FROM alpine:3.20

RUN apk add --no-cache busybox-extras

COPY site /site

EXPOSE 80

CMD ["/usr/sbin/httpd", "-f", "-p", "80", "-h", "/site"]
