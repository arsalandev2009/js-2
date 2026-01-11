let array = ["junk "," crew "," tools "," error "," fuel "," noise "," food "," broken panel "," water "," trash "," supplies "," oxygen "," spare parts "," debris "," lab equipment "];


fixedStation = array.slice(1, 10);
array.shift();
fixedStation.splice(2, 1);
fixedStation.splice(3, 1);
fixedStation.splice(4, 1);
fixedStation.pop();
fixedStation.push(" supplies ", " oxygen ");



document.writeln(fixedStation);
