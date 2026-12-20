FROM nginx:alpine

# Copy the app files into Nginx's web folder
COPY index.html style.css script.js challenges.js /usr/share/nginx/html/

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]