angular.module('habitApp', [])
  .controller('HabitController', ['$scope', '$timeout', function($scope, $timeout) {
    // Load habits from localStorage or start empty
    $scope.habits = JSON.parse(localStorage.getItem('habits')) || [];

    // List of motivational quotes
    const quotes = [
      "Great job! Keep it up!",
      "You're doing amazing!",
      "Every step counts!",
      "Consistency is key!",
      "One day at a time!",
      "Keep pushing forward!",
      "You got this!",
      "Small progress is still progress!"
    ];

    $scope.newHabit = "";
    $scope.motivationalQuote = "";

    // Add new habit
    $scope.addHabit = function() {
      const name = $scope.newHabit.trim();
      if (name === "") return;

      // Check for duplicate habit names
      if ($scope.habits.some(h => h.name.toLowerCase() === name.toLowerCase())) {
        alert("Habit already exists!");
        return;
      }

      $scope.habits.push({
        name: name,
        doneToday: false,
        streak: 0,
        lastCheckedDate: null
      });

      $scope.newHabit = "";
      saveHabits();
    };

    // Save habits to localStorage
    function saveHabits() {
      localStorage.setItem('habits', JSON.stringify($scope.habits));
    }

    // Toggle habit done for today
    $scope.toggleDone = function(habit) {
      const today = new Date().toDateString();

      if (habit.doneToday) {
        // If this is a new day or last checked was yesterday, increase streak
        if (habit.lastCheckedDate !== today) {
          if (habit.lastCheckedDate) {
            const lastDate = new Date(habit.lastCheckedDate);
            const diff = (new Date(today) - lastDate) / (1000 * 60 * 60 * 24);
            if (diff === 1) {
              habit.streak++;
            } else if (diff > 1) {
              habit.streak = 1; // reset streak if broken
            }
          } else {
            habit.streak = 1; // first time done
          }
          habit.lastCheckedDate = today;

          // Show motivational quote
          $scope.motivationalQuote = quotes[Math.floor(Math.random() * quotes.length)];

          // Hide quote after 3 seconds
          $timeout(() => {
            $scope.motivationalQuote = "";
          }, 3000);
        }
      } else {
        // unchecked today, reset streak (optional)
        habit.streak = 0;
        habit.lastCheckedDate = null;
      }

      saveHabits();
    };

    // When user presses Enter in input box, add habit
    $scope.checkEnter = function(event) {
      if (event.which === 13) {
        $scope.addHabit();
      }
    };

    // Reset 'doneToday' for new day
    function resetDailyStatus() {
      const today = new Date().toDateString();

      $scope.habits.forEach(habit => {
        if (habit.lastCheckedDate !== today) {
          habit.doneToday = false;
        }
      });
      saveHabits();
    }

    // Reset daily statuses on load
    resetDailyStatus();
  }]);
