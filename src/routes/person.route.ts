// import { Request, Response, Router } from "express";
// import { PersonController } from "../controllers/person.controller";

// const router: Router = Router();
// const personController = new PersonController();


// //1. Get All -persons(Replce app witb router)
// // router.get("/", personController.getAllPersons);


// router.get("/get/all", personController.getAllPersons);
// router.post("/create/person/new",personController.addPerson );

// //TAsk: implement router
// //POST /create/person/ new
// //Make controller to store data indataset
// //and retrurn created person
// //Implement and text in postman






// export default router;

import express, { Request, Response, Router } from "express"; 
import { PersonController } from "../controllers/person.controller";

const router: Router = Router();
const personController = new PersonController();



//1. get all persons
router.get("/get/all", personController.getAllpersons);
router.post("/create/person/new", personController.addPerson);

export default router;