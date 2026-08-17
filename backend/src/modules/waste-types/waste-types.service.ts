import { wasteTypeRepository } from './waste-types.repository.js';
import { WasteTypeEntity } from './waste-types.types.js';

export class WasteTypeService {
  async getActiveWasteTypes(): Promise<WasteTypeEntity[]> {
    return await wasteTypeRepository.findAllActive();
  }

  async createWasteType(name: string, code: string, description?: string): Promise<WasteTypeEntity> {
    return await wasteTypeRepository.create(name, code, description);
  }

  async deactivateWasteType(id: string): Promise<void> {
    await wasteTypeRepository.deactivate(id);
  }
}

export const wasteTypeService = new WasteTypeService();
