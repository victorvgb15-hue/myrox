#!/usr/bin/env python3
"""Tiny static dev server for MyRox (no external deps)."""
import functools
import http.server
import socketserver

PORT = 5173
Handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=".")


class Server(socketserver.ThreadingTCPServer):
    allow_reuse_address = True
    daemon_threads = True


if __name__ == "__main__":
    with Server(("0.0.0.0", PORT), Handler) as httpd:
        print(f"MyRox dev server on http://0.0.0.0:{PORT}")
        httpd.serve_forever()
