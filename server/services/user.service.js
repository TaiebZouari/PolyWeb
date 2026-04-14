const DB_CONSTS = require("../utils/env");
const { dbService } = require('./database.service');

class UserService {

    constructor() {
        this.dbService = dbService;
    }

     /**
     * TODO : Récupérer la collection des utilisateurs
     */
    get userCollection() {
        return this.dbService.db.collection(DB_CONSTS.DB_COLLECTION_USERS);
    }

    /**
     * TODO : Créer un nouvel utilisateur si le pseudonyme n'est pas déjà utilisé
     * @param {string} username Nom de l'utilisateur à créer
     * @returns {Promise<{username:string}|undefined>} - L'utilisateur créé ou undefined si déjà existant
     */
    async createUser(username) {
        const existingUser = await this.userExists(username);
        if (existingUser) return undefined;

        await this.userCollection.insertOne({ username });
        return { username };
    }

    /**
     * Vérifie si un utilisateur existe pour se connecter
     * @param {string} username Nom de l'utilisateur à vérifier
     * @returns {Promise<Object|null>} - Le nom de l'utilisateur (sans _id) ou null s'il n'existe pas
     */
    async userExists(username) {
        return this.userCollection.findOne({ username }, { projection: { _id: 0 } });
    }

    /**
     * Réinitialise la base de données des utilisateurs
     */
    async resetDatabase() {
        await this.userCollection.deleteMany({});
    }

}

const userService = new UserService();
module.exports = { userService };