//How to query data socrce

import { person } from "../types/person.type";
import { dataset } from "../models/person.model";

export interface IPersonRepository{
    getOne(id:number): person | undefined;
    getAll() : person[];
    createPerson(person: person): person;
}


// export class PersonArrayRepository implements IPersonRepository{
//     getOne(id: number): person | undefined {
//         const person = "select* from person where id = $1";
//         return person;
//     }
//}


export class PersonArrayRepository implements IPersonRepository{
    getOne(id: number): person | undefined {
        const person = dataset.find(p => p.id === id);
        return person;
    }

    getAll(): person[]{
        return dataset;
    }

    createPerson(person: person): person {
        dataset.push(person);
        return person;
    }

    //create a function updatedperson take id and data to update,
    //data can be partial person
    //returns updated person
    //implementy repo, service, controller, route for updated person and test athe api

    // updatePerson(person: person): person
}