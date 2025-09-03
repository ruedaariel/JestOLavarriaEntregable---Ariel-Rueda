import { Test, TestingModule } from '@nestjs/testing';
import { NotebooksController } from './notebooks.controller';
import { NotebooksService } from './notebooks.service';
import { Notebook } from './entities/notebook.entity';
import { AppModule } from '../app.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HttpException, HttpStatus } from '@nestjs/common';

describe('NotebooksController', () => {
  let controller: NotebooksController;
  // agrego el servicio
  let service: NotebooksService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      // Importa el módulo principal de la app y el módulo TypeORM con la entidad Notebook
      imports: [AppModule, TypeOrmModule.forFeature([Notebook])],
      controllers: [NotebooksController],
      providers: [NotebooksService],
    }).compile();

    controller = module.get<NotebooksController>(NotebooksController);
    service = module.get<NotebooksService>(NotebooksService);
  });

  // Define una prueba que verifica que se retorna un arreglo de notebooks
  it('debe retornar un arreglo de notebooks', async () => {
    // Define el resultado esperado como un arreglo vacío de notebooks
    const resultado: Notebook[] = [];

    // Simula la implementación del método findAll del servicio para que retorne el resultado esperado
    jest
      .spyOn(service, 'findAll')
      .mockImplementation(() => Promise.resolve(resultado));

    // Llama al método findAll del controlador
    const respuesta = await controller.findAll();

    // Verifica que la respuesta sea igual al resultado esperado
    expect(respuesta).toBe(resultado);
  });

  // Define una prueba que verifica la creación de un notebook
  it('debe crear un notebook', async () => {
    // Define un nuevo notebook con datos de ejemplo
    const nuevoNotebook: Notebook = {
      id: 1,
      title: 'Lenovo',
      content: 'no arranca',
    };

    // Simula la implementación del método create del servicio para que retorne el nuevo notebook
    jest
      .spyOn(service, 'create')
      .mockImplementation(() => Promise.resolve(nuevoNotebook));

    // Llama al método create del controlador con el nuevo notebook
    const respuesta = await controller.create(nuevoNotebook);

    // Verifica que la respuesta sea igual al notebook creado
    expect(respuesta).toBe(nuevoNotebook);
  });

  // estos dos test aseguran el 100% pedido, pero debi recurrir a ayuda para poder hacerlos
  // no estaba seguro de como simular el error del servicio

  it('debe lanzar un HttpException si el servicio falla', async () => {
    // Simula que el método findAll del servicio lanza un error
    jest.spyOn(service, 'findAll').mockImplementation(() => {
      throw new Error('Fallo en la base de datos'); // Fuerza un error al llamar al servicio
    });

    // Ejecuta el método del controlador y espera que lance una excepción
    await expect(controller.findAll()).rejects.toThrow(
      new HttpException(
        'Error retrieving notebooks',
        HttpStatus.INTERNAL_SERVER_ERROR,
      ),
    );
  });

  it('debe lanzar un HttpException si la creación falla', async () => {
    // Simula que el método create del servicio lanza un error
    jest.spyOn(service, 'create').mockImplementation(() => {
      throw new Error('Fallo en la base de datos'); // Fuerza un error al llamar al servicio
    });

    // Ejecuta el método del controlador y espera que lance una excepción
    await expect(
      controller.create({ title: 'Lenovo', content: 'no arranca' }),
    ).rejects.toThrow(
      new HttpException(
        'Error creating notebook',
        HttpStatus.INTERNAL_SERVER_ERROR,
      ),
    );
  });
});
