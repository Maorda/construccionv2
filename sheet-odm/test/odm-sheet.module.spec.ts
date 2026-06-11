import { Test } from '@nestjs/testing';
import { OdmSheetModule } from '../src/';

describe('OdmSheetModule', () => {
    it('debe registrarse correctamente con forRootAsync', async () => {
        const module = await Test.createTestingModule({
            imports: [
                OdmSheetModule.forRootAsync({
                    useFactory: () => ({
                        SPREADSHEET_ID: 'test-id',
                        googleDriveConfig: { client_email: 'test@mail.com', private_key: 'key' },
                    }),
                }),
            ],
        }).compile();

        expect(module).toBeDefined();
        expect(module.get('SPREADSHEET_ID')).toBe('test-id');
    });
});