import * as tutorials from "../controllers/tutorial.controller.js";
import express from "express";
 
export default (app) => {
    let router = express.Router();
 
    // Créer un nouveau tutoriel
    router.post("/", tutorials.create);
 
    // Récupérer tous les tutoriels
    router.get("/", tutorials.findAll);
 
    // Récupérer un seul tutoriel avec son id
    router.get("/:id", tutorials.findOne);
 
    // Mettre à jour un tutoriel avec son id
    router.put("/:id", tutorials.update);
 
    // Supprimer un tutoriel avec son id
    router.delete("/:id", tutorials.deleteOne);
 
    // Supprimer tous les tutoriels
    router.delete("/", tutorials.deleteAll);
 
    // Trouver tous les tutoriels publiés
    router.get("/published", tutorials.findAllPublished);
 
    app.use("/api/tutorials", router);
};