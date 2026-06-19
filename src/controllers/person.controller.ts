import { Request, Response } from "express";
import { dataset } from "../models/person.model";
import { HttpException } from "../exceptions/http-exception";
import { ApiResponseHelper } from "../utils/apihelper.util";
import {z} from "zod";
import { parse } from "node:path";
import { CreatePersonDTO } from "../dtos/person.dto";

import { PersonService } from "../services/person.service";
const personService = new PersonService();

export class PersonController{
    addPerson(arg0: string, addPerson: any) {
        throw new Error("Method not implemented.");
    }
    async getAllpersons(req:Request, res: Response){
        // path function
        // return res.json(dataset);
        try{
            const someVar: any={};

            if(!someVar.ref){
                // throw new error("Reference not found");// either
                // return ApiResponseHelper.error(
                //     res,"Reference not found",404
                // );
                throw new HttpException(404,"Reference not found")
            }
            // someVar.ref.add("test");
            
            return ApiResponseHelper.success(
            res,dataset,"Person fetched succcessfully",200
        );
    }catch(err:Error | any){
        return ApiResponseHelper.error(
            res,"Failed to fetch persons",err.status ?? 500
        )
    }
    }

    // API consistency
    // 1. consistent repsonse structure
    // 2. logic thorugh exception
    // 3. combine response and error handling

    async createOnePerson(req:Request, res: Response){

        const parsedData = CreatePersonDTO.safeParse(req.body);
        if(!parsedData.success){
            return ApiResponseHelper.error(
                res,z.prettifyError(parsedData.error),400
            );
        }

        const newPerson = personService.createPerson(parsedData.data);
        
        return ApiResponseHelper.success(
            res,newPerson,"Person created successfully",201
        );
    }
}