"""Dedicated remote checkpoint transport; tested against local bare remotes.

Never use the public website repository for unpublished editorial payloads.
An administrator must configure a private checkpoint repository and restricted
credentials before a hosted runner can use this adapter.
"""
import subprocess
from .controller import GitStore, ZERO, Conflict, require

class RemoteGitStore(GitStore):
    ref = "refs/heads/tenx-draft-checkpoints"

    def __init__(self, path, *, remote="checkpoint", private_confirmed=False):
        require(private_confirmed is True and remote == "checkpoint",
                "dedicated private checkpoint remote required")
        super().__init__(path)
        self.remote = remote

    def read(self):
        raw = self.git("ls-remote", "--refs", self.remote, self.ref).decode().strip()
        if not raw:
            return None, ZERO
        self.git("fetch", "--no-tags", self.remote, self.ref)
        fetched = self.git("rev-parse", "FETCH_HEAD").decode().strip()
        import json
        return json.loads(self.git("show", fetched + ":checkpoint.json")), fetched

    def save(self, state, expected):
        # Build local objects; never use a local ref as a remote lock.
        latest, observed = self.read()
        if observed != expected:
            raise Conflict("remote checkpoint changed")
        local = self.git("rev-parse", "--verify", self.ref, check=False).decode().strip() or ZERO
        self.git("update-ref", self.ref, expected, local)
        payload, head = super().save(state, expected)
        # Exact lease on a dedicated checkpoint ref, with a verified parent.
        # No unconditional force, no website/main updates.
        lease = expected if expected != ZERO else ""
        self.git("push", "--force-with-lease=" + self.ref + ":" + lease,
                 self.remote, head + ":" + self.ref)
        return payload, head
