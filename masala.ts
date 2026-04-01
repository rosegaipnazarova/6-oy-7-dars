function stringLengths(arr: string[]): number[] {
    return arr.map(i=>i.length)  
}

function tupleToObject(arr: [string, number, string]): {name: string,
age: number, job: string} {
      return {
        name: arr[0],
         age: arr[1],
          job: arr[2]
      }
}


type Car = { make: string; model: string; year: number };

function getCarModels(cars: Car[]): string[] {
      return cars.map(car=>car.model)
}


function checkId(id: string | number): string {
      if(typeof(id)==="number"){
        return "number"
      }else{
        return "string"
      }
}


function upperCaseKeys(obj: Record<string, any>): object {
  const newObj = Object.entries(obj).map(([i,res])=>{return [i.toUpperCase(), res]});
      return Object.fromEntries(newObj)
}