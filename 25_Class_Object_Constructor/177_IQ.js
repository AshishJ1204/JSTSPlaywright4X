class Car{
    // Constructor
    // Default vs Param

    constructor(assigned_name) {
        this.name = assigned_name;
    }
}    // end of Class body

    let Hyundai_i10 = new Car("i10");
    console.log(Hyundai_i10.name);

    let MG_Hector = new Car("MG Hector");
    console.log(MG_Hector.name);

    const i11 = new Car("i11");     // constructor runs → "i10"
const Nexon = new Car("Nexon");