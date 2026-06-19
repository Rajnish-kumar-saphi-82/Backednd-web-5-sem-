import {z} from "zod";
import { personSchema } from "../types/person.type";

//DTO - data transfer object - what is person in the request/ response
export const CreatePersonDTO = personSchema.omit({id:true});
// export const CreatePeresonDTO = personSchema.pick({ name:true, age: true});
//alternative
//for create , id is not requitred

export type CreatePersonDTO = z.infer<typeof CreatePersonDTO>;