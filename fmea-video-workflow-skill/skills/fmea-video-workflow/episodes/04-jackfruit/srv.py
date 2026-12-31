import http.server,sys;http.server.test(HandlerClass=type('Q',(http.server.SimpleHTTPRequestHandler,),{'log_message':lambda *a:None}),port=8123,bind='127.0.0.1')
