var app = angular.module("birthdayApp", ["ngRoute"]);

app.config(function ($routeProvider) {
  $routeProvider
    .when("/", {
      templateUrl: "views/home.html",
      controller: "MainController"
    })
    .when("/add", {
      templateUrl: "views/add.html",
      controller: "MainController"
    })
    .when("/calendar", {
      templateUrl: "views/calendar.html",
      controller: "MainController"
    })
    .when("/upcoming", {
      templateUrl: "views/upcoming.html",
      controller: "MainController"
    })
    .when("/countdown", {
      templateUrl: "views/countdown.html",
      controller: "MainController"
    })
    .when("/about", {
      templateUrl: "views/about.html",
      controller: "MainController"
    })
    .when("/thank-you", {
      templateUrl: "views/thankyou.html",
      controller: "MainController"
    })
    .otherwise({
      redirectTo: "/"
    });
});
