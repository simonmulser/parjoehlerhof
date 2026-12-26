const sass = require('gulp-sass')(require('sass'));

var gulp = require("gulp"),
  fileinclude = require("gulp-file-include"),
  rename = require("gulp-rename"),
  i18n = require("gulp-html-i18n"),
  clean = require("gulp-clean"),
  joinPath = require("path").join,
  filter = require("gulp-filter");
(rev = require("gulp-rev").default),
  (revReplace = require("gulp-rev-replace")),
  (cleanCSS = require("gulp-clean-css")),
  ({ pipeline } = require("stream")),
  (uglify = require("gulp-uglify"));

var paths = {
  templates: "./templates",
  css: "./assets/css",
  defaultskin: "./assets/default-skin",
  js: "./assets/js",
  fonts: "./assets/fonts",
  favicon: "./assets/favicon",
  images: "./images",
  dist: "./dist",
  languages: "./languages",
  redirects: "_redirects"
};

var task = {};

gulp.task(
  "html",
  (task.html = function() {
    return gulp
      .src(joinPath(paths.templates, "**/*.tpl.html"))
      .pipe(fileinclude({ indent: true }))
      .pipe(
        rename({
          extname: ""
        })
      )
      .pipe(
        rename({
          extname: ".html"
        })
      )
      .pipe(
        i18n({
          langDir: "./languages",
          createLangDirs: true,
          trace: true
        })
      )
      .pipe(gulp.dest(paths.dist));
  })
);

gulp.task(
  "css",
  (task.sass = function() {
    const cssFilter = filter("**/*.css", { restore: true });
    const scssFilter = filter("**/*.scss", { restore: true });

    return gulp
      .src(joinPath(paths.css, "**/*.*"), { encoding: false })
      .pipe(scssFilter)
      .pipe(sass().on("error", sass.logError))
      .pipe(scssFilter.restore)
      .pipe(cssFilter)
      .pipe(cleanCSS({ rebase: false }))
      .pipe(rev())
      .pipe(cssFilter.restore)
      .pipe(gulp.dest(joinPath(paths.dist, "/assets/css")))
      .pipe(rev.manifest())
      .pipe(gulp.dest(paths.dist));
  })
);

gulp.task(
  "revReplace",
  (task.revReplace = function() {
    var manifest = gulp.src(joinPath(paths.dist, "rev-manifest.json"));

    return gulp
      .src(joinPath(paths.dist, "**/*.html"))
      .pipe(revReplace({ manifest: manifest }))
      .pipe(gulp.dest(paths.dist));
  })
);

gulp.task(
  "images",
  (task.images = function() {
    return gulp
      .src(joinPath(paths.images, "**/*"), { encoding: false })
      .pipe(gulp.dest(joinPath(paths.dist, "images")));
  })
);

gulp.task(
  "favicon",
  (task.favicon = function() {
    return gulp
      .src(joinPath(paths.favicon, "**/*"), { encoding: false })
      .pipe(gulp.dest(paths.dist));
  })
);

gulp.task("js", function(cb) {
  pipeline(
    gulp.src(joinPath(paths.js, "**/*.js")),
    uglify(),
    gulp.dest(joinPath(paths.dist, paths.js)),
    cb
  );
});

gulp.task(
  "fonts",
  (task.fonts = function() {
    return gulp
      .src(joinPath(paths.fonts, "**/*"), { encoding: false })
      .pipe(gulp.dest(joinPath(paths.dist, paths.fonts)));
  })
);

gulp.task(
  "redirects",
  (task.redirects = function() {
    return gulp.src(paths.redirects).pipe(gulp.dest(paths.dist));
  })
);

gulp.task(
  "clean",
  (task.clean = function() {
    return gulp.src(joinPath(paths.dist, "*")).pipe(clean());
  })
);

gulp.task(
  "pages",
  (task.pages = gulp.series("html"))
);

gulp.task(
  "default",
  (task.default = gulp.series(
    "pages",
    "css",
    "images",
    "favicon",
    "js",
    "fonts",
    "revReplace",
    "redirects"
  ))
);

gulp.task("build", (task.build = gulp.series(task.clean, task.default)));

gulp.task("watch", function() {
  gulp.watch(joinPath(paths.templates, "**/*.html"), gulp.series("pages", "revReplace"));
  gulp.watch(joinPath(paths.css, "**/*.scss"), gulp.series("css", "pages", "revReplace"));
  gulp.watch(joinPath(paths.languages, "**/*.yaml"), gulp.series("pages", "revReplace"));
  gulp.watch(joinPath(paths.js, "**/*.js"), gulp.series("js"));
});
