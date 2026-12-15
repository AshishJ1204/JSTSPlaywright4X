// Readonly

interface Point{
     x:number; // Can be modified after creation
     y:number;
}

const point : Point = {
    x:10,
    y:10,
}
console.log(point)

point.x = 15
console.log(point)