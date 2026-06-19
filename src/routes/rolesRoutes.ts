import { Router } from 'express';
import RolesController from '../controllers/rolesController';
import { AllowedRoles } from '../middleware/AllowedRoles';

const rolesRouter = Router();

rolesRouter.get('/get-all-roles', AllowedRoles("Admin"), RolesController.GetAllRoles);
rolesRouter.post('/create-roles',  AllowedRoles("Admin"),RolesController.CreateRoles);
rolesRouter.delete('/delete-roles/:id',  AllowedRoles("Admin"), RolesController.DeleteRoles);
rolesRouter.put('/update-roles/:id',  AllowedRoles("Admin"),RolesController.UpdateRoles);
  rolesRouter.get('/get-roles/:id', AllowedRoles("Admin"), RolesController.GetRolesById);

export default rolesRouter;


