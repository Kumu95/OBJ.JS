                        //  JAVASCRIPT Object \\

const newSym =Symbol('key')     //Symbol

const mobileModel={
    brand:"sumsang",
    model:"s24 ultra",
    processor:"sandragon gen-3",
    camera:"3mg, 4mg,4mg",
    GB:"21 GB",

    [newSym]:"key1",   //symbol
    "Selfie camera MP": 12,

    branModel: function(){
        return` mobile brand is ${this.brand} and model is ${this.model} the phn ${this.camera} is 3gen.`
    }
}
console.log(mobileModel. branModel())
console.log(mobileModel.model)

console.log(mobileModel)
console.log(mobileModel.model)   //update
console.log(mobileModel.processor)   //dot(.) Notation

console.log(mobileModel[newSym])   //symbol

console.log(mobileModel["Selfie camera MP"])   //sqare brac notation

console.log(mobileModel.hasOwnProperty("camera"))
console.log(mobileModel.hasOwnProperty("modal"))
console.log(Object.keys(mobileModel))
console.log(Object.values(mobileModel))


const obj={
    a:1,
    b:2,
    c:3
}
const obj1={
    d:4,
    e:5,
    f:6
}

const finalobj={...obj, ...obj1}

console.log(finalobj)


