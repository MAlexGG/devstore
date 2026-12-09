import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Home from './Home';
import products from '../../../assets/data.json';

describe('Home - integración', () => {
  describe('Estado inicial', () => {
    it('muestra todos los productos al cargar', () => {
      render(<Home />);
      expect(screen.getByText('Teclado mecánico')).toBeInTheDocument();
      expect(screen.getByText('Monitor 27 pulgadas')).toBeInTheDocument();
      expect(screen.getByText('Ratón inalámbrico')).toBeInTheDocument();
    });

    it('el buscador está vacío al inicio', () => {
      render(<Home />);
      const input = screen.getByLabelText('Buscar productos');
      expect(input.value).toBe('');
    });

    it('la categoría "Todas" aparece seleccionada al inicio', () => {
      render(<Home />);
      const select = screen.getByLabelText('Categoría');
      expect(select.value).toBe('Todas');
    });
  });

  describe('Búsqueda por nombre', () => {
    it('filtra los productos al escribir un nombre', () => {
      render(<Home />);
      const input = screen.getByLabelText('Buscar productos');
      fireEvent.change(input, { target: { value: 'monitor' } });
      expect(screen.getByText('Monitor 27 pulgadas')).toBeInTheDocument();
      expect(screen.queryByText('Teclado mecánico')).not.toBeInTheDocument();
      expect(screen.queryByText('Ratón inalámbrico')).not.toBeInTheDocument();
    });

    it('funciona con coincidencias parciales', () => {
      render(<Home />);
      const input = screen.getByLabelText('Buscar productos');
      fireEvent.change(input, { target: { value: 'tecl' } });
      expect(screen.getByText('Teclado mecánico')).toBeInTheDocument();
      expect(screen.getAllByText(/Teclado/).length).toBe(1);
    });

    it('no muestra productos que no coinciden', () => {
      render(<Home />);
      const input = screen.getByLabelText('Buscar productos');
      fireEvent.change(input, { target: { value: 'zzz' } });
      expect(screen.queryByText('Teclado mecánico')).not.toBeInTheDocument();
      expect(screen.queryByText('Monitor 27 pulgadas')).not.toBeInTheDocument();
      expect(screen.queryByText('Ratón inalámbrico')).not.toBeInTheDocument();
    });
  });

  describe('Filtro por categoría', () => {
    it('mostrar únicamente los productos de la categoría seleccionada', () => {
      render(<Home />);
      const select = screen.getByLabelText('Categoría');
      fireEvent.change(select, { target: { value: 'Monitores' } });
      expect(screen.getByText('Monitor 27 pulgadas')).toBeInTheDocument();
      expect(screen.queryByText('Teclado mecánico')).not.toBeInTheDocument();
      expect(screen.queryByText('Ratón inalámbrico')).not.toBeInTheDocument();
    });

    it('volver a "Todas" elimina el filtro de categoría', () => {
      render(<Home />);
      const select = screen.getByLabelText('Categoría');
      fireEvent.change(select, { target: { value: 'Monitores' } });
      expect(screen.queryByText('Teclado mecánico')).not.toBeInTheDocument();

      fireEvent.change(select, { target: { value: 'Todas' } });
      expect(screen.getByText('Teclado mecánico')).toBeInTheDocument();
      expect(screen.getByText('Monitor 27 pulgadas')).toBeInTheDocument();
      expect(screen.getByText('Ratón inalámbrico')).toBeInTheDocument();
    });
  });

  describe('Filtros combinados', () => {
    it('aplica ambos filtros mediante lógica AND', () => {
      render(<Home />);
      const input = screen.getByLabelText('Buscar productos');
      const select = screen.getByLabelText('Categoría');

      fireEvent.change(input, { target: { value: 'teclado' } });
      fireEvent.change(select, { target: { value: 'Periféricos' } });

      expect(screen.getByText('Teclado mecánico')).toBeInTheDocument();
      expect(screen.queryByText('Ratón inalámbrico')).not.toBeInTheDocument();
    });

    it('filtros combinados sin coincidencias muestra estado vacío', () => {
      render(<Home />);
      const input = screen.getByLabelText('Buscar productos');
      const select = screen.getByLabelText('Categoría');

      fireEvent.change(input, { target: { value: 'monitor' } });
      fireEvent.change(select, { target: { value: 'Periféricos' } });

      expect(screen.queryByText('Monitor 27 pulgadas')).not.toBeInTheDocument();
      expect(screen.getByText('No se encontraron productos')).toBeInTheDocument();
    });
  });

  describe('Estado vacío', () => {
    it('muestra "No se encontraron productos" cuando no hay coincidencias', () => {
      render(<Home />);
      const input = screen.getByLabelText('Buscar productos');
      fireEvent.change(input, { target: { value: 'zzz' } });
      expect(screen.getByText('No se encontraron productos')).toBeInTheDocument();
      expect(screen.queryByText('Teclado mecánico')).not.toBeInTheDocument();
    });

    it('no muestra productos cuando el resultado es un array vacío', () => {
      render(<Home />);
      const input = screen.getByLabelText('Buscar productos');
      fireEvent.change(input, { target: { value: 'producto inexistente' } });
      expect(screen.queryByText('Teclado mecánico')).not.toBeInTheDocument();
      expect(screen.queryByText('Monitor 27 pulgadas')).not.toBeInTheDocument();
      expect(screen.queryByText('Ratón inalámbrico')).not.toBeInTheDocument();
    });
  });

  describe('Actualización reactiva', () => {
    it('los resultados cambian automáticamente al modificar los filtros', () => {
      render(<Home />);
      const input = screen.getByLabelText('Buscar productos');

      fireEvent.change(input, { target: { value: 'teclado' } });
      expect(screen.getByText('Teclado mecánico')).toBeInTheDocument();
      expect(screen.queryByText('Monitor 27 pulgadas')).not.toBeInTheDocument();

      fireEvent.change(input, { target: { value: 'monitor' } });
      expect(screen.getByText('Monitor 27 pulgadas')).toBeInTheDocument();
      expect(screen.queryByText('Teclado mecánico')).not.toBeInTheDocument();
    });

    it('limpiar los filtros devuelve todos los productos', () => {
      render(<Home />);
      const input = screen.getByLabelText('Buscar productos');
      const select = screen.getByLabelText('Categoría');

      fireEvent.change(input, { target: { value: 'monitor' } });
      fireEvent.change(select, { target: { value: 'Monitores' } });
      expect(screen.queryByText('Teclado mecánico')).not.toBeInTheDocument();

      fireEvent.change(input, { target: { value: '' } });
      fireEvent.change(select, { target: { value: 'Todas' } });
      expect(screen.getByText('Teclado mecánico')).toBeInTheDocument();
      expect(screen.getByText('Monitor 27 pulgadas')).toBeInTheDocument();
      expect(screen.getByText('Ratón inalámbrico')).toBeInTheDocument();
    });
  });

  describe('Accesibilidad básica', () => {
    it('el enlace "Saltar al contenido" apunta al contenido principal', () => {
      render(<Home />);
      const skipLink = screen.getByText('Saltar al contenido');
      expect(skipLink).toHaveAttribute('href', '#main-content');
    });
  });
});
