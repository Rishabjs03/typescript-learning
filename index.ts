interface usertype {
    firstname: string,
    lastname: string,
    age: number
}

// let user: usertype = {
//     firstname: 'rishab',
//     lastname: "agarwal",
//     age: 19,
// }

function islegal(user: usertype) {
    if (user.age > 18) {
        return true;

    } else {
        return false;
    }
}

// next example
interface people {
    name: string;
    age: number;
    greet?: () => string;
}

class Manager implements people {
    name: string;
    age: number;
    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;

    }
}

let user = new Manager('john', 30);
console.log(user.age)

// types intersection

type employee = {
    name: string;
    startDate: Date;
}
type manager = {
    name: string;
    department: string;
}

type teamlead = employee & manager;

const teamLead: teamlead = {
    name: 'rishab',
    startDate: new Date(),
    department: 'software developer'

}

// pick api

interface user {
    id: string;
    name: string;
    age: string;
    email: string;
}

type updateprops = Pick<user, 'name' | 'age' | 'email'>
// partial api
type updatepropsoptional = Partial<updateprops>

function udpateuser(updateprops: updatepropsoptional) {

}
// record
// type users = Record<string, user>
// const users: user = {
//     "hi": { age: 12, name: 'harkirat' }
//     "yo": { age: 16, name: 'rishab' }

// }
// map
type USers = {
    name: string;
    age: number;
}

const users = new Map<string, USers>()
users.set('hmajs', { name: 'rishab', age: 12 })

const userss = users.get('hmajs');
console.log(userss)