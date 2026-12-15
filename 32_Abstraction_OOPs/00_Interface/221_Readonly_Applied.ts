// Readonly

interface Point{
     readonly x:number; // Cannot be modified after creation
     readonly y:number;
}

const point : Point = {
    x:10,
    y:10,
}
console.log(point)

// point.x = 15 // on hover over on x it shows error 'Error: Cannot assign to
//  'x' because it is a read-only property.'
console.log(point)