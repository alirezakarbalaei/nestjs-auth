import { Module } from "@nestjs/common";
import { UsersService } from "./users.service";

@Module({
    providers: [UsersService],
    exports: [UsersService] // Since the service is exported here, we can import it in other modules and use its services. here we can use UserService inside the auth.service.ts after importing UsersService in auth.module.ts.
})
export class UsersModule {}