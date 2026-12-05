function Car(make,model){
	this.make=make;
	this.model=model;
}

Car.prototype.getMakeModel=function(){
	return `${this.make} ${this.model}`;
}


//creating inheritance from Car
SportsCar.prototype=Object.create(Car.prototype);

function SportsCar(make,model,topSpeed){
	Car.call(this,make,model);
	this.topSpeed=topSpeed;
}

SportsCar.prototype.getTopSpeed=function(){
	return `${this.topSpeed}`;
}




// Do not change the code below
window.Car = Car;
window.SportsCar = SportsCar;
