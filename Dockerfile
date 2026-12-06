FROM alpine:3.20

COPY site /site

EXPOSE 80

CMD ["httpd", "-f", "-p", "80", "-h", "/site"]
