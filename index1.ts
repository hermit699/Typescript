//!destructuring merging 

interface IA {
    a: string;
}
interface IA {
    b: string;
}

let obj: IA ={
    a: "",
    b: "",
};

type IA ={
    a: string;
};

type TA ={ 
    b: string;

}; //duplicate identifier 'TA']


//! class 


class User {
   public  name: string;
protected  email: string;
    private password: string; 

    constructor (public name: string, protected  email: string, private password: string ){
        this.email = email;
        this.name = name;
        this.password = password;
    }
getPassword(){
    return this.password;
}


}

const user12 = new User("","","");


//! utility types: 



interface Ilogin {
    email: string;
    password: string;

}

interface Iregister  extends Ilogin {
    name: string;
    phone?:string;  

} & Tlogin;

let o1: Iregister ={ 
    email: "",
    name: "",
    password: "",
};

// type T = Required <Iregister> 
let o: Required <Iregister>  = { 
    email: "",
    name: "",
    password: "",
};



//! partial -> Optional  

let o2:Partial< Iregister>  = {};


//!readonly 
let o:Readonly< Iregister>  = {
    email:"",
    name: "",
    password: "",
    phone:"",
};

//pick and omit self practise: 


//! generic 



const wrapper = <T>(a: T): T => {
    return a;
};

wrapper<string>("");
wrapper<number>(12);
wrapper<{a: string; b: string}> ({a:"", b: ""});
wrapper<number[]>([12,3,545,6,7]);





//interface
interface IBox <T>{
    value: T;
}

let box : IBox<string> {
    value: " ",
};
 let box1: Ibox<number>={
    value: 1,
 };

 let box2: Ibox<{x: number; y:number}>={
    value:{
        x: 12, 
        y:12,
    },
 };

 let box3: IBox<{x: number; y: string}> ={
    value: {
        x: 12,
        y: 12,
    },
 };
