//imports
import gulp from 'gulp'

import webpack from 'webpack-stream';
import del from 'del';

import yargs from 'yargs';
import sass from 'gulp-sass';
import cleanCss from 'gulp-clean-css';
import gulpif from 'gulp-if';
const PRODUCTION = yargs.argv.prod;
import { src, dest, watch, series, parallel } from 'gulp';
import postcss from 'gulp-postcss';
import sourcemaps from 'gulp-sourcemaps';
import autoprefixer from 'autoprefixer';
import imagemin from 'gulp-imagemin';
const webp = require('gulp-webp');
import named from 'vinyl-named';
import rename from 'gulp-rename';
import stylus from 'gulp-stylus';
const gap = require('gulp-append-prepend');
var newer = require('gulp-newer');
var concat = require('gulp-concat');
var uglify = require('gulp-uglify');
var pipeline = require('readable-stream').pipeline;
var purge = require('gulp-css-purge');
const cssScss = require('gulp-css-scss');
var sassbeautify = require('gulp-sassbeautify');
var less = require('gulp-less');
var path = require('path');
var smushit = require('gulp-smushit');
const minify = require('gulp-minify');
var bump = require('gulp-bump');

//this task will minify and convert the main styles sheet down to css, and that's what will be compiled
export const stylesMain = () => {
  return src(['src/scss/style.scss'])
    .pipe(gulpif(!PRODUCTION, sourcemaps.init()))
    .pipe(sass().on('error', sass.logError))
    .pipe(postcss([ autoprefixer ]))
    .pipe(cleanCss({compatibility:'ie8'}))
    .pipe(gulpif(!PRODUCTION, sourcemaps.write()))
    .pipe(rename({ extname: '.min.css' }))
    .pipe(dest('wp-content/themes/neve-child-master'));
}

//compiling scss down to css, except for style.scss because thats getting compiled somewhere different than the rest
export const styles = () => {
  return src(['src/scss/**/*.scss', '!src/scss/style.scss', '!src/scss/fonts.scss'])
    .pipe(gulpif(!PRODUCTION, sourcemaps.init()))
    .pipe(sass().on('error', sass.logError))
    .pipe(gulpif(PRODUCTION, postcss([ autoprefixer ])))
    .pipe(gulpif(PRODUCTION, cleanCss({compatibility:'ie8'})))
    .pipe(gulpif(!PRODUCTION, sourcemaps.write()))
    .pipe(dest('dist/css'));
}

//compiling all scss to one unified main css file in dist
export const stylesUnify = () => {
  return src(['dist/css/**/*.css'])
    .pipe(concat('main.css'))
    .pipe(purge({
        trim : true,
        shorten : true,
        verbose : true
    }))
    .pipe(rename({
        basename: "main",
        suffix: ".min",
        extname: ".css"
    }))
    .pipe(dest('dist/'));
}

//compiling stylus
export const styles2 = () => {
  return src(['src/stylus/**/*.styl'])
    .pipe(gulpif(!PRODUCTION, sourcemaps.init()))
    .pipe(stylus({
      compress: true
    }))
    .pipe(gulpif(PRODUCTION, postcss([ autoprefixer ])))
    .pipe(gulpif(PRODUCTION, cleanCss({compatibility:'ie8'})))
    .pipe(gulpif(!PRODUCTION, sourcemaps.write()))
    .pipe(dest('dist/'));
}

export const lessStyles = () => {
  return src('src/less/**/*.less')
    .pipe(sourcemaps.init())
    .pipe(less())
    .pipe(sourcemaps.write())
    .pipe(dest('dist/css'));
}


export const images = () => {
  return src('src/images/**/*.{jpg,jpeg,png,svg,gif}')
    .pipe(newer('src/images/**/*.png'))
    .pipe(gulpif(PRODUCTION, imagemin([
          imagemin.jpegtran({progressive: true}),
          imagemin.optipng({optimizationLevel: 9})
    ], {
    	verbose: true
    })))
    .pipe(dest('dist/images'));
}

export const prependVariables = () => {
  return src(['src/scss/**/*.scss'])
    .pipe(gap.prependText('@import \'variables.scss\';'))
    .pipe(dest('src/scss/'));
}

export const copy = () => {
  return src(['src/**/*','!src/{images,js,scss}','!src/{images,js,scss}/**/*'])
    .pipe(dest('dist'));
}

export const clean = () => del(['dist']);

//export const dev = series(clean, parallel(styles, images, copy), watchChanges)
//export const build = series(clean, parallel(styles, images, copy))
//export default dev;

export const scripts = () => {
  return src(['src/js/**/*.js'])
    .pipe(named())
    .pipe(webpack({
      module: {
        rules: [
          {
            test: /\.js$/,
            use: {
              loader: 'babel-loader',
              options: {
                presets: []
            }
          }
        }
      ]
    },
    mode: PRODUCTION ? 'production' : 'development',
    output: {
      filename: '[name].js'
    },
    externals: {
      jquery: 'jQuery'
    },
  }))
  .pipe(minify({
    ext:{
        min:'.js'
    }}))
  .pipe(dest('dist/js'));
}
//command gulp watchChanges will auto update minified css files whenever we change the corresponding .scss file
export const watchChanges = () => {
  watch('src/scss/**/*.scss', styles);
  watch('src/scss/**/*.scss', stylesMain);
  watch('src/stylus/**/*.styl', styles2);
  watch('src/scss/**/*.scss',  stylesUnify);
  watch('src/images/**/*.{jpg,jpeg,png,svg,gif}', images);
  watch(['src/**/*','!src/{images,js,scss}','!src/{images,js,scss}/**/*'], copy);
  watch('src/js/**/*.js', scripts);
  watch('src/less/**/*.less', lessStyles);
}
