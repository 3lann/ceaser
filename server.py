import os
import cgi
import http.server
import socketserver

PORT = 8000
DIRECTORY = os.path.dirname(os.path.abspath(__file__))

class CustomHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def do_POST(self):
        if self.path == '/upload':
            # Parse the form data posted
            form = cgi.FieldStorage(
                fp=self.rfile,
                headers=self.headers,
                environ={
                    'REQUEST_METHOD': 'POST',
                    'CONTENT_TYPE': self.headers['Content-Type'],
                }
            )

            # Extract target path and file data
            if 'target_path' not in form or 'image' not in form:
                self.send_error(400, "Missing 'target_path' or 'image' in form data")
                return

            target_relative_path = form['target_path'].value
            file_item = form['image']

            if not file_item.file:
                self.send_error(400, "No file uploaded")
                return

            # Prevent directory traversal attacks
            target_path = os.path.abspath(os.path.join(DIRECTORY, target_relative_path))
            if not target_path.startswith(DIRECTORY):
                self.send_error(403, "Invalid target path")
                return
            
            # Ensure the directory exists
            os.makedirs(os.path.dirname(target_path), exist_ok=True)

            # Write the file to disk, overwriting if exists
            try:
                with open(target_path, 'wb') as output_file:
                    output_file.write(file_item.file.read())
                
                self.send_response(200)
                self.send_header('Content-type', 'application/json')
                self.send_header('Access-Control-Allow-Origin', '*')
                self.end_headers()
                self.wfile.write(b'{"status": "success"}')
                print(f"Successfully saved image to {target_path}")

            except Exception as e:
                self.send_error(500, f"Error saving file: {str(e)}")
        else:
            self.send_error(404, "Endpoint not found")

    def end_headers(self):
        # Adding CORS headers for safety, though they shouldn't strictly be needed full-origin locally
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate')
        super().end_headers()

if __name__ == '__main__':
    # Allow port reuse to quickly bind after killing the old server
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer(("", PORT), CustomHTTPRequestHandler) as httpd:
        print(f"Serving at port {PORT} with /upload endpoint enabled...")
        httpd.serve_forever()
