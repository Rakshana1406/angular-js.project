app.controller("MainController", function ($scope, $interval) {
  $scope.birthdays = JSON.parse(localStorage.getItem("birthdays") || "[]");

  $scope.newBirthday = {};

$scope.addBirthday = function () {
  $scope.birthdays.push($scope.newBirthday); // add to list
  localStorage.setItem("birthdays", JSON.stringify($scope.birthdays)); // save to localStorage
  $scope.newBirthday = {}; // clear form
  window.location = "#!/thank-you"; // redirect
};

  // INIT calendar values
$scope.today = new Date();
$scope.currentMonth = $scope.today.getMonth();
$scope.currentYear = $scope.today.getFullYear();

$scope.getDaysInMonth = function (month, year) {
  return new Date(year, month + 1, 0).getDate();
};

$scope.getFirstDayOfMonth = function (month, year) {
  return new Date(year, month, 1).getDay(); // 0 = Sunday
};

$scope.changeMonth = function (offset) {
  $scope.currentMonth += offset;
  if ($scope.currentMonth > 11) {
    $scope.currentMonth = 0;
    $scope.currentYear++;
  } else if ($scope.currentMonth < 0) {
    $scope.currentMonth = 11;
    $scope.currentYear--;
  }
  $scope.generateCalendar();
};

$scope.hasBirthday = function (day) {
  if (!day) return false;
  return $scope.birthdays.some(b => {
    const date = new Date(b.date);
    return date.getMonth() === $scope.currentMonth && date.getDate() === day;
  });
};

$scope.getBirthdayName = function (day) {
  if (!day) return '';
  const match = $scope.birthdays.find(b => {
    const date = new Date(b.date);
    return date.getMonth() === $scope.currentMonth && date.getDate() === day;
  });
  return match ? match.name : '';
};

$scope.generateCalendar = function () {
  $scope.currentMonthName = new Date($scope.currentYear, $scope.currentMonth).toLocaleString('default', { month: 'long' });
  const daysInMonth = $scope.getDaysInMonth($scope.currentMonth, $scope.currentYear);
  const startDay = $scope.getFirstDayOfMonth($scope.currentMonth, $scope.currentYear);

  let calendar = [];
  let week = [];
  let day = 1;

  // Fill calendar with null placeholders before start day
  for (let i = 0; i < startDay; i++) {
    week.push(null);
  }

  for (let i = startDay; i < 7; i++) {
    week.push(day++);
  }
  calendar.push(week);

  while (day <= daysInMonth) {
    week = [];
    for (let i = 0; i < 7; i++) {
      if (day <= daysInMonth) {
        week.push(day++);
      } else {
        week.push(null);
      }
    }
    calendar.push(week);
  }

  $scope.calendar = calendar;
};

$scope.generateCalendar(); // Initialize on load


  $scope.getUpcoming = function () {
  const today = new Date();
  return $scope.birthdays.map(b => {
    const bDate = new Date(b.date);
    const thisYearBirthday = new Date(today.getFullYear(), bDate.getMonth(), bDate.getDate());

    if (thisYearBirthday < today) {
      thisYearBirthday.setFullYear(today.getFullYear() + 1); // move to next year
    }

    const timeDiff = thisYearBirthday - today;
    const daysLeft = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));

    return {
      ...b,
      daysLeft: daysLeft
    };
  }).sort((a, b) => a.daysLeft - b.daysLeft);
};


  $scope.getNextBirthday = function () {
    const list = $scope.getUpcoming();
    return list.length ? list[0] : null;
  };

  // Countdown logic
  $interval(function () {
    $scope.nextBirthday = $scope.getNextBirthday();
    if ($scope.nextBirthday) {
      const nextDate = new Date($scope.nextBirthday.date);
      nextDate.setFullYear(new Date().getFullYear());
      if (nextDate < new Date()) nextDate.setFullYear(nextDate.getFullYear() + 1);

      const diff = nextDate - new Date();
      const seconds = Math.floor(diff / 1000);
      $scope.countdown = {
        days: Math.floor(seconds / (60 * 60 * 24)),
        hours: Math.floor((seconds / (60 * 60)) % 24),
        minutes: Math.floor((seconds / 60) % 60),
        seconds: seconds % 60
      };
    }
  }, 1000);
  
  $scope.clearBirthdays = function () {
  localStorage.removeItem("birthdays");
  $scope.birthdays = [];
  $scope.cleared = true;
};

});
