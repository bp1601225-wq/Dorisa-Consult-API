import { prisma } from "../lib/prisma";
import { isAdmin } from "./AdminChecker";


export const UserService = { 

    async GetAllUsers() {

       
        return prisma.user.findMany({
select: {
    name: true,
    email: true,
    role: true,
    createdAt: true,
}
        })


},


async CreateUser(data:any) {


    const {userId, name, email, password, role} = data;

    //  check user is an admin
    await isAdmin(userId) 

    return prisma.user.create({
        data: {
            name,
            email,
            password,
            role
        }
    })

}

}