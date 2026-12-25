import { UserService } from "../Services/userServices";
import { isAdmin } from "../Services/AdminChecker";
export const UserController = {
    async GetAllUsers(req, res, next) {
        try {
            const user = req.user;
            if (!user) {
                return res.status(401).json({
                    success: false,
                    message: "Authentication Required",
                });
            }
            await isAdmin(user.id);
            const users = await UserService.GetAllUsers();
            return res.status(200).json({
                success: true,
                message: "Users fetched successfully",
                data: users,
            });
        }
        catch (error) {
            next(error);
        }
    },
    async CreateUser(req, res, next) {
        try {
            const user = req.user;
            if (!user) {
                return res.status(401).json({
                    success: false,
                    message: "Please login first",
                });
            }
            await isAdmin(user.id);
            console.log(`req is `, req.body);
            const newUser = await UserService.CreateUser(req.body);
            return res.status(201).json({
                success: true,
                message: "User created successfully",
                data: newUser,
            });
        }
        catch (error) {
            console.log(error);
            next(error);
        }
    },
};
