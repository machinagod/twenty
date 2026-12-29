import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ApiKeyEntity } from 'src/engine/core-modules/api-key/api-key.entity';
import { ApiKeyLastUsedService } from 'src/engine/core-modules/api-key/services/api-key-last-used.service';
import { provideWorkspaceScopedRepository } from 'src/engine/twenty-orm/workspace-scoped-repository/provide-workspace-scoped-repository';

// Apart from ApiKeyModule, which imports the TokenModule that needs this service.
@Module({
  imports: [TypeOrmModule.forFeature([ApiKeyEntity])],
  providers: [
    ApiKeyLastUsedService,
    provideWorkspaceScopedRepository(ApiKeyEntity),
  ],
  exports: [ApiKeyLastUsedService],
})
export class ApiKeyLastUsedModule {}
