import http.server
import socketserver
import os
import webbrowser
from urllib.parse import urlparse

class CustomHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # Add CORS headers for better compatibility
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        super().end_headers()
    
    def do_OPTIONS(self):
        # Handle preflight requests
        self.send_response(200)
        self.end_headers()

def start_server(port=8000):
    """Start the HTTP server on the specified port"""
    
    # Change to the directory containing this script
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    
    # Create server
    with socketserver.TCPServer(("", port), CustomHTTPRequestHandler) as httpd:
        print(f"🚀 Server started at http://localhost:{port}")
        print(f"📁 Serving files from: {os.getcwd()}")
        print(f"🌐 Open your browser and go to: http://localhost:{port}")
        print(f"📱 Instagram-themed login page is ready!")
        print(f"⏹️  Press Ctrl+C to stop the server")
        print("-" * 50)
        
        try:
            # Automatically open the browser
            webbrowser.open(f'http://localhost:{port}')
            
            # Start serving
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n🛑 Server stopped by user")
        except Exception as e:
            print(f"❌ Error: {e}")

if __name__ == "__main__":
    try:
        start_server()
    except OSError as e:
        if "Address already in use" in str(e):
            print("⚠️  Port 8000 is already in use. Trying port 8001...")
            try:
                start_server(8001)
            except OSError:
                print("❌ Both ports 8000 and 8001 are in use.")
                print("💡 Please close other applications or specify a different port.")
        else:
            print(f"❌ Error starting server: {e}")







