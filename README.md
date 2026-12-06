# Abdullah’s Photo App

A photo-sharing app by Abdullah Sharaf. Visitors can browse and search the gallery. Registered users can publish photos with titles and descriptions and comment on posts. The server generates thumbnails for uploaded images.

The full app uses Node.js, Express, Handlebars and MySQL. The `prototype/` folder contains the earlier standalone HTML, CSS and JavaScript version. Open `prototype/html/home.html` to explore its gallery interface without setting up the server.

## Run the full app locally

1. Create an empty MySQL 8 database named `photo_app` and a local MySQL user with privileges on that database. The default username is `photoapp`. The session store creates its own table on startup.
2. From this folder, initialize the tables with `mysql -u photoapp -p photo_app < config/schema.sql`.
3. Install the locked dependencies with `npm ci`. This project uses older native versions of bcrypt and sharp, which may need a compatible Node.js environment and build tools.
4. In a Bash or Zsh terminal, run the following commands. Enter your local database password when prompted.

```sh
printf 'Database password: '
read -rs DB_PASSWORD
printf '\n'
export DB_PASSWORD
export SESSION_SECRET="$(openssl rand -hex 32)"
npm start
```

Open <http://localhost:3000>. Register an account and upload a photo to populate the empty gallery. To override the defaults, set `DB_HOST`, `DB_USER`, `DB_NAME` or `PORT` before starting the server.

This is a portfolio source release with its original dependency versions. Review and update the dependencies and application security before hosting a live instance.

## License

See [LICENSE](LICENSE) for the original MIT notice.
