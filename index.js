


function convertToCelsius(fahrenheit) {
  const celsius = (fahrenheit - 32) * 5 / 9;
  return celsius;
}


function describeTemperature(fahrenheit) {
  const celsius = convertToCelsius(fahrenheit);

  if (celsius < 0) {
    return "very cold";
  } else if (celsius < 20) {
    return "cold";
  } else if (celsius < 30) {
    return "warm";
  } else if (celsius < 40) {
    return "hot";
  } else {
    return "very hot";
  }
}



const input = prompt("Pick a Temperature (F°):");
const fahrenheit = parseFloat(input);


if (isNaN(fahrenheit)) {
  alert("Please enter a real number.");
} else {
  const celsius = convertToCelsius(fahrenheit);
  const description = describeTemperature(fahrenheit);

  alert(
    `${fahrenheit}°F is about ${celsius.toFixed(1)}°C — it feels ${description}.`
  );
}