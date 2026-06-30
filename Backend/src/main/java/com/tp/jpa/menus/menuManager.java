package com.tp.jpa.menus;

import com.tp.jpa.model.Categoria;
import com.tp.jpa.model.Producto;
import com.tp.jpa.model.Usuario;
import com.tp.jpa.model.enums.Rol;
import com.tp.jpa.repository.*;
import com.tp.jpa.model.enums.FormaPago;
import com.tp.jpa.model.DetallePedido;
import com.tp.jpa.model.Pedido;
import com.tp.jpa.model.enums.Estado;
import java.time.LocalDate;

import java.util.ArrayList;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.Scanner;

public class menuManager {
    Scanner sc;
    CategoriaRepository categoriaRepository;
    ProductoRepository productoRepository;
    UsuarioRepository usuarioRepository;
    PedidoRepository pedidoRepository;

    public menuManager() {
        this.sc = new Scanner(System.in);
        this.categoriaRepository = new CategoriaRepository();
        this.productoRepository = new ProductoRepository();
        this.usuarioRepository = new UsuarioRepository();
        this.pedidoRepository = new PedidoRepository();
    }


    //Menues:

    public void menuPrincipal() {
        int opcion = 0;
        do {
            System.out.println("""
                    MENU PRINICIPAL:
                    1 - GESTION DE CATEGORIAS
                    2 - GESTION DE PRODUCTOS
                    3 - REPORTES PRODUCTOS
                    4 - GESTION DE USUARIOS
                    5 - GESTION DE PEDIDOS
                    6 - REPORTES FACTURACION
                    0 - SALIR
                    """);

            System.out.println("Selecciona una opcion: ");
            opcion = sc.nextInt();

            switch (opcion) {
                case 1 -> submenuCategoria();
                case 2 -> submenuProducto();
                case 3 -> submenuReportes();
                case 4 -> submenuUsuario();
                case 5 -> submenuPedido();
                case 6 -> submenuFacturacion();
                case 0 -> System.out.println("Saliendo... ");
                default -> System.out.println("Opcion Invalida");
            }

        } while (opcion != 0);
    }

    public void submenuCategoria() {
        int opcion = 0;
        do {
            System.out.println("""
                    MENU CATEGORIAS:
                    1 - ALTA DE CATEGORIA
                    2 - MODIFICAR CATEGORIA
                    3 - BAJA LOGICA DE CATEGORIA
                    4 - LISTA DE CATEGORIAS ACTIVAS
                    0 - VOLVER AL MENU PRINCIPAL
                    """);
            System.out.println("Selecciona una opcion: ");
            opcion = sc.nextInt();

            switch (opcion) {
                case 1 -> altaCategoria();
                case 2 -> modificarCategoria();
                case 3 -> bajaCategoria();
                case 4 -> listarCategoria();
                case 0 -> System.out.println("Volviendo... ");
                default -> System.out.println("Opcion Invalida");
            }
        } while (opcion != 0);
    }

    public void submenuProducto() {
        int opcion = 0;
        do {
            System.out.println("""
                    MENU PRODUCTOS:
                    1 - ALTA DE PRODUCTO
                    2 - MODIFICAR PRODUCTO
                    3 - BAJA LOGICA DE PRODUCTOS
                    4 - LISTA DE PRODUCTOS ACTIVOS
                    0 - VOLVER AL MENU PRINCIPAL
                    """);
            System.out.println("Selecciona una opcion: ");
            opcion = sc.nextInt();

            switch (opcion) {
                case 1 -> altaProducto();
                case 2 -> modificarProducto();
                case 3 -> bajaProducto();
                case 4 -> listarProducto();
                case 0 -> System.out.println("Volviendo...");
                default -> System.out.println("Opcion invalida");

            }
        } while (opcion != 0);
    }

    public void submenuReportes() {
        int opcion = 0;
        do {
            System.out.println("""
                    MENU REPORTES:
                    1 - PRODUCTOS POR CATEGORIA
                    0 - VOLVER AL MENU PRINCIPAL
                    """);
            System.out.println("Selecciona una Opcion: ");
            opcion = sc.nextInt();

            switch (opcion) {
                case 1 -> productosPorCategoria();
                case 0 -> System.out.println("Saliendo... ");
                default -> System.out.println("Opcion Invalida");
            }
        } while (opcion != 0);
    } //Productos Por Categoria

    public void submenuUsuario() {
        int opcion = 0;
        do {
            System.out.println("""
                    MENU USUARIO:
                    1 - ALTA DE USUARIO
                    2 - MODIFICAR USUARIO
                    3 - BUSCAR USUARIO POR MAIL
                    4 - BAJA LOGICA DE USUARIO
                    5 - LISTA DE USUARIOS ACTIVOS
                    0 - VOLVER AL MENU PRINCIPAL
                    """);
            System.out.println("Selecciona una opcion: ");
            opcion = sc.nextInt();

            switch (opcion) {
                case 1 -> altaUsuario();
                case 2 -> modificarUsuario();
                case 3 -> buscarUsuarioPorMail();
                case 4 -> bajaUsuario();
                case 5 -> listarUsuario();
                case 0 -> System.out.println("Volviendo...");
                default -> System.out.println("Opcion invalida");

            }
        } while (opcion != 0);
    }

    public void submenuPedido() {
        int opcion = 0;
        do {
            System.out.println("""
                    MENU PEDIDOS:
                    1 - ALTA DE PEDIDOS
                    2 - MODIFICAR ESTADO DE PEDIDO
                    3 - BAJA LOGICA DE PEDIDOS
                    4 - PEDIDO POR USUARIO
                    5 - LISTA DE PEDIDOS ACTIVAS
                    6 - MOSTRAR PRODUCTOS DISPONIBLES
                    0 - VOLVER AL MENU PRINCIPAL
                    """);
            System.out.println("Selecciona una opcion: ");
            opcion = sc.nextInt();

            switch (opcion) {
                case 1 -> altaPedido();
                case 2 -> modificarEstadoPedido();
                case 3 -> bajaPedido();
                case 4 -> pedidoPorUsuario();
                case 5 -> pedidoPorEstado();
                case 6 -> mostrarProductosDisponibles();
                case 0 -> System.out.println("Volviendo... ");
                default -> System.out.println("Opcion Invalida");
            }
        } while (opcion != 0);
    }

    public void submenuFacturacion() {
        int opcion = 0;

        do {
            System.out.println("""
                MENU REPORTES DE FACTURACION:
                1 - TOTAL FACTURADO
                0 - VOLVER AL MENU PRINCIPAL
                """);

            System.out.print("Seleccione una opcion: ");
            opcion = sc.nextInt();

            switch (opcion) {
                case 1 -> totalFacturado();
                case 0 -> System.out.println("Volviendo...");
                default -> System.out.println("Opcion invalida.");
            }

        } while (opcion != 0);
    } //Total Facturado


    //Funciones del Menu Categoria:

    public void altaCategoria() {
        sc.nextLine();
        System.out.println("--ALTA DE CATEGORIA--");
        String nombre;

        do {
            System.out.print("Nombre de la categoria: ");
            nombre = sc.nextLine().trim();

            if(nombre.isBlank()) {
                System.out.println("El nombre no puede estar vacio.");
            }

        } while(nombre.isBlank());

        System.out.print("Ingrese la descripcion: ");
        String descripcion = sc.nextLine().trim();

        Categoria c = Categoria.builder()
                .nombre(nombre)
                .descripcion(descripcion)
                .build();

        c.setCreatedAt(LocalDateTime.now());
        Categoria aux = categoriaRepository.guardar(c);

        System.out.println("Categoria creada con ID: " + aux.getId());
    }

    public void modificarCategoria() {
        System.out.println("--MODIFICAR CATEGORIA--");
        mostrarListaCat();
        System.out.println("Seleccione la Id de la categoria a modificar: ");
        int buscar = sc.nextInt();

        Optional<Categoria> opcional = categoriaRepository.buscarPorId(buscar);

        if(opcional.isPresent()){
            sc.nextLine();
            Categoria categoria = opcional.get();
            if(!categoria.isEliminado()){
                System.out.println("Ingrese el Nuevo Nombre, Nombre Actual: "+categoria.getNombre()+" [Enter para conservar]: ");
                String nombre = sc.nextLine();
                System.out.println("Ingrese la Nueva Descripcion, Descripcion Actual: "+categoria.getDescripcion()+" [Enter para conservar]: ");
                String descripcion = sc.nextLine();

                if(!nombre.isBlank()){
                    categoria.setNombre(nombre);
                }else{
                    System.out.println("Nombre no modificado");
                }

                if(!descripcion.isBlank()){
                    categoria.setDescripcion(descripcion);
                }else{
                    System.out.println("Descripcion no modificada");
                }

                categoriaRepository.guardar(categoria);
                System.out.println("Categoria actualizada!");
            }else{
                System.out.println("Categoria no encontrada");
            }

        }else{
            System.out.println("Categoria no encontrada");
        }
    }

    public void listarCategoria() {
        System.out.println("--CATEGORIAS ACTIVAS--");
        mostrarListaCat();
    }

    public void bajaCategoria() {
        System.out.println("--ELIMINAR CATEGORIA--");
        mostrarListaCat();
        System.out.println("Seleccione la Id de la categoria a eliminar: ");
        int buscar = sc.nextInt();
        sc.nextLine();

        Optional<Categoria> opcional = categoriaRepository.buscarPorId(buscar);

        if (opcional.isEmpty()||opcional.get().isEliminado()) {
            System.out.println("ERROR! La Categoria no existe o ya fue dada de baja.");
            return;
        }
        Categoria categoria = opcional.get();
        categoriaRepository.eliminarLogico(categoria.getId());
        System.out.println("La categoria " + categoria.getNombre() + " ha sido dada de baja");
        }

    private void mostrarListaCat() {
        List<Categoria> lista = categoriaRepository.listarActivos();
        if(!lista.isEmpty()){
            for (Categoria c : lista){
                System.out.println("ID: "+c.getId()+" | Categoria: "+c.getNombre()+" | Descripcion: "+c.getDescripcion());
            }
        }else{
            System.out.println("No hay categorias activas");
        }
    }


    //Funciones del Menu Productos

    public void altaProducto() {
        sc.nextLine();
        System.out.println("--ALTA DE PRODUCTO--");

        List<Categoria> activas = categoriaRepository.listarActivos();

        if(activas.isEmpty()) {
            System.out.println("No hay categorias activas. Operacion Cancelada!");
            return;
        }
        for (Categoria c : activas){
            System.out.println(c.getId()+" - "+c.getNombre());
        }

        System.out.println("Ingrese la ID de la categoria: ");
        Long id = Long.parseLong(sc.nextLine());

        Optional<Categoria> opcional = categoriaRepository.buscarPorId(id);

        if (opcional.isEmpty()) {
            System.out.println("Categoria no encontrada");
            return;
        }
        Categoria categoria = opcional.get();

            String nombre;
            double precio;
            int stock;

            do {
                System.out.print("Nombre del producto: ");
                nombre = sc.nextLine();

                if(nombre.isBlank()) {
                    System.out.println("El nombre no puede estar vacio.");
                }

            } while(nombre.isBlank());

            System.out.print("Ingrese la descripcion: ");
            String descripcion = sc.nextLine().trim();

            do {
                System.out.print("Precio del producto: ");
                precio = Double.parseDouble(sc.nextLine());

                if(precio <= 0) {
                    System.out.print("Precio invalido, debe ser mayor a 0");
                }

            } while(precio <= 0);

            do {
                System.out.print("Stock del producto: ");
                stock = Integer.parseInt(sc.nextLine());

                if(stock < 0) {
                    System.out.print("Stock invalido, debe ser mayor o igual a 0");
                }

            } while(stock < 0);

        System.out.print("Imagen: ");
        String imagen = sc.nextLine();

        System.out.print("¿Disponible?: ");
        boolean disponible = Boolean.parseBoolean(sc.nextLine());

            Producto p = Producto.builder()
                    .nombre(nombre)
                    .descripcion(descripcion)
                    .precio(precio)
                    .stock(stock)
                    .imagen(imagen)
                    .disponible(disponible)
                    .categoria(categoria)
                    .build();
        productoRepository.guardar(p);

        System.out.println("Producto creado con ID: " + p.getId());
        System.out.println("Categoria asignada: " + categoria.getNombre());

    }

    public void modificarProducto() {
        sc.nextLine();
        System.out.println("--MODIFICAR PRODUCTO--");
        mostrarListaProd();
        System.out.println("Seleccione la Id del producto a modificar: ");
        int buscar = Integer.parseInt(sc.nextLine());

        Optional<Producto> opcional = productoRepository.buscarPorId(buscar);

        if(opcional.isPresent()){

            Producto producto = opcional.get();
            if(!producto.isEliminado()){

                if(producto.getCategoria()!=null){
                    System.out.println("Ingrese la id de la nueva categoria del producto, categoria actual: '"+producto.getCategoria().getNombre()+"' [Enter para conservar]: ");

                }else{
                    System.out.println("Ingrese la id de la nueva categoria del producto, categoria actual: producto sin categoria [Enter para conservar]: ");
                }
                System.out.println("Categorias disponibles: ");
                mostrarListaCat();
                System.out.println("Ingrese la id: ");
                String aux=sc.nextLine();
                if(!aux.isBlank()){
                    long id = Long.parseLong(aux);

                    Optional<Categoria> catOpcional = categoriaRepository.buscarPorId(id);

                    if(catOpcional.isPresent()) {

                        Categoria categoria = catOpcional.get();

                        producto.setCategoria(categoria);
                    }else{
                        System.out.println("Categoria no encontrada");
                    }
                }else{
                    System.out.println("Categoria no modificada");
                }



                System.out.println("Ingrese el nuevo nombre, nombre actual: '"+producto.getNombre()+" [Enter para conservar]: ");
                String nombre = sc.nextLine();

                if(!nombre.isBlank()){
                    producto.setNombre(nombre);
                }else{
                    System.out.println("Nombre no modificado");
                }

                System.out.println("Ingrese la nueva descripcion, descripcion actual: '"+producto.getDescripcion()+" [Enter para conservar]: ");
                String descripcion = sc.nextLine();


                if(!descripcion.isBlank()){
                    producto.setDescripcion(descripcion);
                }else{
                    System.out.println("Descripcion no modificada");
                }

                System.out.print("Ingrese el nuevo precio, precio actual: '"+producto.getPrecio()+" [Enter para conservar]: ");
                String inputPrecio = sc.nextLine();

                if(!inputPrecio.isBlank()) {
                    double nuevoPrecio = -1;

                    do {
                        try {
                            nuevoPrecio = Double.parseDouble(inputPrecio);

                            if (nuevoPrecio <= 0) {
                                System.out.println("Precio Invalido, debe ser mayor a 0");
                                System.out.print("Reingrese Precio: ");
                                inputPrecio = sc.nextLine();
                            }
                        } catch (NumberFormatException e) {
                            System.out.println("ERROR! Debe ingresar un numero valido");
                            System.out.print("Reingrese Precio: ");
                            inputPrecio = sc.nextLine();
                            nuevoPrecio = -1;
                        }
                    } while (nuevoPrecio <= 0);
                    producto.setPrecio(nuevoPrecio);
                } else{
                    System.out.println("Precio no modificado");
                }



                System.out.print("Ingrese el nuevo stock, stock actual: '"+producto.getStock()+"' [Enter para conservar]: ");
                String inputStock = sc.nextLine();


                if(!inputStock.isBlank()){
                    int nuevoStock = -1;

                    do {
                        try {
                            nuevoStock = Integer.parseInt(inputStock);

                            if (nuevoStock <= 0) {
                                System.out.println("Stock Invalido, debe ser mayor o igual a 0");
                                System.out.print("Reingrese Stock: ");
                                inputStock = sc.nextLine();
                            }
                        } catch (NumberFormatException e) {
                            System.out.println("ERROR! Debe ingresar un numero valido");
                            System.out.print("Reingrese Stock: ");
                            inputStock = sc.nextLine();
                            nuevoStock = -1;
                        }
                    }  while (nuevoStock <= 0);

                    producto.setStock(nuevoStock);

                    }else{
                    System.out.println("Stock no modificado");
                }

                productoRepository.guardar(producto);
                System.out.println("Producto actualizado!");
            }else{
                System.out.println("Producto no encontrado");
            }

        }else{
            System.out.println("Producto dado de baja");
        }
    }

    public void listarProducto() {
        System.out.println("--LISTA DE PRODUCTOS--");
        mostrarListaProd();
    }

    public void bajaProducto() {
        sc.nextLine();
        System.out.println("--ELIMINAR PRODUCTO--");
        mostrarListaProd();
        System.out.println("Seleccione la Id del producto a eliminar: ");
        int buscar = Integer.parseInt(sc.nextLine());

        Optional<Producto> opcional = productoRepository.buscarPorId(buscar);

        if (opcional.isPresent()) {
            Producto producto = opcional.get();
            producto.setEliminado(true);
            productoRepository.guardar(producto);
            System.out.println("El producto '" + producto.getNombre()+"' ah sido eliminado");
        }else{
            System.out.println("Producto no encontrado");
        }
    }

    private void mostrarListaProd() {
        List<Producto> lista = productoRepository.listarActivos();
        for (Producto p : lista){
            if(p.getCategoria()!=null){
                System.out.println("ID: "+p.getId()+" | Item: "+p.getNombre()+" | Descripcion: "+p.getDescripcion()+" | Precio: "+p.getPrecio()+" | Stock: "+p.getStock()+" | Categoria: "+p.getCategoria().getNombre());
            }else {
                System.out.println("ID: "+p.getId()+" | Item: "+p.getNombre()+" | Descripcion: "+p.getDescripcion()+" | Producto sin categoria");
            }

        }
    }


    //Funciones del Menu de Reportes (Productos Por Categoria)

    public void productosPorCategoria() {
        sc.nextLine();
        long id=0;
        System.out.println("VER PRODUCTOS POR CATEGORIA");
        System.out.println("Categorias Disponibles");
        mostrarListaCat();
        System.out.println("Ingrese la ID de la categoria para ver sus productos:");
        id=Long.parseLong(sc.nextLine());

        Optional<Categoria> cat = categoriaRepository.buscarPorId(id);

        if (cat.isEmpty() || cat.get().isEliminado()) {
            System.out.println("Categoria no encontrada o inactiva");
            return;
        }

        List<Producto> lista = categoriaRepository.buscarProductosPorCategoria(id);
        if(!lista.isEmpty()){
            for (Producto p : lista) {
                System.out.println("ID: " + p.getId() + " | Item: " + p.getNombre() + " | Descripcion: " + p.getDescripcion() + " | Precio: " + p.getPrecio() + " | Stock: " + p.getStock());
            }
        }else{
            System.out.println("No hay productos activos en esta categoría");
        }

    }


    //Funciones del Menu Usuario

    public void altaUsuario(){
        sc.nextLine();
        System.out.println("--ALTA DE USUARIO--");

        System.out.print("Nombre: ");
        String nombre = sc.nextLine();

        System.out.print("Apellido: ");
        String apellido = sc.nextLine();

        System.out.print("Mail: ");
        String mail = sc.nextLine();

        Optional<Usuario> existente = usuarioRepository.buscarPorMail(mail);

        if (existente.isPresent()) {
            System.out.println("Error: el mail ya está en uso");
            return;
        }

        System.out.print("Celular: ");
        String celular = sc.nextLine();

        System.out.print("Contrasenia: ");
        String contrasenia = sc.nextLine();

        Rol rol;
        do {
            System.out.println("Rol (1-ADMIN / 2-USUARIO): ");
            int op = Integer.parseInt(sc.nextLine());
            if (op == 1) {
                rol = Rol.ADMIN;
            } else if (op == 2) {
                rol = Rol.USUARIO;
            } else {
                System.out.println("Opcion Invalida");
                rol = null;
            }
        } while (rol == null);

            Usuario u = Usuario.builder()
                .nombre(nombre)
                .apellido(apellido)
                .mail(mail)
                .celular(celular)
                .contrasenia(contrasenia)
                .rol(rol)
                .eliminado(false)
                .build();

        Usuario aux = usuarioRepository.guardar(u);

        System.out.println("Usuario creado con ID: " + aux.getId());
        }

    public void modificarUsuario(){
        sc.nextLine();
            System.out.println("--MODIFICAR USUARIO--");

            mostrarListaUsu();

            System.out.print("Ingrese la ID del usuario a modificar: ");
            Long id = Long.parseLong(sc.nextLine());

            Optional<Usuario> opcional = usuarioRepository.buscarPorId(id);

            if (opcional.isEmpty() || opcional.get().isEliminado()) {
                System.out.println("Error: usuario no encontrado o dado de baja.");
                return;
            }

            Usuario usuario = opcional.get();

            System.out.print("Nuevo nombre (actual: " + usuario.getNombre() + ") [Enter para conservar]: ");
            String nombre = sc.nextLine().trim();

            if (!nombre.isBlank()) {
                usuario.setNombre(nombre);
            } else {
                System.out.println("Nombre NO modificado");
            }

            System.out.print("Nuevo apellido (actual: " + usuario.getApellido() + ") [Enter para conservar]: ");
            String apellido = sc.nextLine().trim();

            if (!apellido.isBlank()) {
                usuario.setApellido(apellido);
            } else {
                System.out.println("Apellido NO modificado");
            }

            System.out.print("Nuevo mail (actual: " + usuario.getMail() + ") [Enter para conservar]: ");
            String mail = sc.nextLine().trim();

            if (!mail.isBlank()) {

                Optional<Usuario> usuarioConMail = usuarioRepository.buscarPorMail(mail);

                /*
                 * El mail puede ser el mismo que ya tiene el usuario.
                 * Solo es conflicto si pertenece a OTRO usuario.
                 */
                if (usuarioConMail.isPresent()
                        && !usuarioConMail.get().getId().equals(usuario.getId())) {

                    System.out.println("ERROR! El mail ya está en uso por otro usuario.");
                    return;
                }

                usuario.setMail(mail);
            }

            System.out.print("Nuevo telefono (actual: " + usuario.getCelular() + ") [Enter para conservar]: ");
            String celular = sc.nextLine().trim();

            if (!celular.isBlank()) {
                usuario.setCelular(celular);
            } else {
                System.out.println("Telefono NO modificado");
            }

            System.out.print("Nueva contraseña [Enter para conservar]: ");
            String password = sc.nextLine();

            if (!password.isBlank()) {
                usuario.setContrasenia(password);
            } else {
                System.out.println("Contrasenia NO modificado");
            }

            System.out.print("Nuevo rol (actual: " + usuario.getRol() + ") 1-ADMIN / 2-USUARIO [Enter para conservar]: ");

            String inputRol = sc.nextLine().trim();

            if (!inputRol.isBlank()) {
                if (inputRol.equals("1")) {
                    usuario.setRol(Rol.ADMIN);
                } else if (inputRol.equals("2")) {
                    usuario.setRol(Rol.USUARIO);
                } else {
                    System.out.println("Rol inválido. Se conserva el rol anterior.");
                }
            } else {
                System.out.println("Rol NO modificado");
            }

            usuarioRepository.guardar(usuario);

            System.out.println("Usuario actualizado correctamente.");
        }

    public void listarUsuario() {
        System.out.println("--LISTA DE USUARIOS ACTIVOS--");
            mostrarListaUsu();
        }

    public void bajaUsuario(){
        sc.nextLine();
            System.out.println("--BAJA DE USUARIO--");

            mostrarListaUsu();

            System.out.print("Ingrese la ID del usuario a dar de baja: ");
            Long id = Long.parseLong(sc.nextLine());

            Optional<Usuario> opcional = usuarioRepository.buscarPorId(id);

            if (opcional.isEmpty() || opcional.get().isEliminado()) {
                System.out.println("Error: el usuario no existe o ya fue dado de baja.");
                return;
            }

            Usuario usuario = opcional.get();

            usuarioRepository.eliminarLogico(usuario.getId());

            System.out.println(
                    "Usuario dado de baja: "
                            + usuario.getNombre()
                            + " "
                            + usuario.getApellido()
            );
        }

    public void buscarUsuarioPorMail(){
            sc.nextLine();
            System.out.println("--BUSCAR USUARIO POR MAIL--");

            System.out.print("Ingrese el mail del usuario: ");
            String mail = sc.nextLine().trim();

            Optional<Usuario> opcional = usuarioRepository.buscarPorMail(mail);

            if (opcional.isPresent()) {
                Usuario usuario = opcional.get();

                System.out.println("ID: " + usuario.getId());
                System.out.println("Nombre: " + usuario.getNombre());
                System.out.println("Apellido: " + usuario.getApellido());
                System.out.println("Mail: " + usuario.getMail());
                System.out.println("Celular: " + usuario.getCelular());
                System.out.println("Rol: " + usuario.getRol());

            } else {
                System.out.println("No existe un usuario activo con ese mail.");
            }
        }

    private void mostrarListaUsu() {
        List<Usuario> lista = usuarioRepository.listarActivos();

        if (lista.isEmpty()){
            System.out.println("No hay usuarios activos");
            return;
        }
        for (Usuario u : lista){
            System.out.println("ID: " + u.getId() + " | Nombre: " + u.getNombre() + " | Apellido: " + u.getApellido() + " | Mail: " + u.getMail() + " | Telefono: " + u.getCelular() + " | Rol: " + u.getRol());
        }

        }


    //Funciones del Menu Pedido

    public void altaPedido(){
        sc.nextLine();
        System.out.println("-- ALTA DE PEDIDO --");

        List<Usuario> usuariosActivos = usuarioRepository.listarActivos();

        if (usuariosActivos.isEmpty()) {
            System.out.println("No hay usuarios activos para asociar al pedido.");
            return;
        }

        mostrarListaUsu();

        System.out.print("Ingrese la ID del usuario: ");
        Long idUsuario = Long.parseLong(sc.nextLine());

        Optional<Usuario> usuarioOpcional = usuarioRepository.buscarPorId(idUsuario);

        if (usuarioOpcional.isEmpty() || usuarioOpcional.get().isEliminado()) {
            System.out.println("Usuario no encontrado o dado de baja.");
            return;
        }

        Usuario usuario = usuarioOpcional.get();

        System.out.println(
                "Usuario seleccionado: " + usuario.getNombre() + " " + usuario.getApellido()
        );

        FormaPago formaPago = null;

        while (formaPago == null) {

            System.out.println("""
            FORMA DE PAGO:
            1 - TARJETA
            2 - TRANSFERENCIA
            3 - EFECTIVO
            """);

            System.out.print("Seleccione una opcion: ");
            String opcionPago = sc.nextLine();

            switch (opcionPago) {
                case "1" -> formaPago = FormaPago.TARJETA;
                case "2" -> formaPago = FormaPago.TRANSFERENCIA;
                case "3" -> formaPago = FormaPago.EFECTIVO;
                default -> System.out.println("Opcion de pago invalida.");
            }
        }
        System.out.println("Forma de pago seleccionada: " + formaPago);

        List<Producto> productosDisponibles = mostrarProductosDisponibles();

        if (productosDisponibles.isEmpty()) {
            System.out.println("No se puede crear un pedido sin productos disponibles.");
            return;
        }

        List<DetallePedido> detalles = new ArrayList<>();

        boolean seguirAgregando = true;

        while (seguirAgregando) {

            System.out.print("Ingrese el ID del producto: ");
            Long idProducto = Long.parseLong(sc.nextLine());

            Optional<Producto> productoOpcional = productoRepository.buscarPorId(idProducto);

            if (productoOpcional.isEmpty()) {
                System.out.println("Producto no encontrado.");
                continue;
            }

            Producto producto = productoOpcional.get();

            if (producto.isEliminado()) {
                System.out.println("El producto está dado de baja.");
                continue;
            }

            if (!Boolean.TRUE.equals(producto.getDisponible())) {
                System.out.println("El producto no está disponible.");
                continue;
            }

            if (producto.getStock() <= 0) {
                System.out.println("El producto no tiene stock.");
                continue;
            }

            System.out.print("Ingrese la cantidad: ");
            int cantidad;

            try {
                cantidad = Integer.parseInt(sc.nextLine());
            } catch (NumberFormatException e) {
                System.out.println("La cantidad debe ser un número entero.");
                continue;
            }

            if (cantidad <= 0) {
                System.out.println("La cantidad debe ser mayor a 0.");
                continue;
            }

            if (cantidad > producto.getStock()) {
                System.out.println(
                        "Stock insuficiente. Stock disponible: " + producto.getStock()
                );
                continue;
            }

            DetallePedido detalle = DetallePedido.builder()
                    .producto(producto)
                    .cantidad(cantidad)
                    .subTotal(producto.getPrecio() * cantidad)
                    .build();

            detalles.add(detalle);

            System.out.print("¿Desea agregar otro producto? (S/N): ");
            String respuesta = sc.nextLine().trim();

            seguirAgregando = respuesta.equalsIgnoreCase("S");
        }
        if (detalles.isEmpty()) {
            System.out.println("No se puede crear un pedido sin productos.");
            return;
        }

        Pedido pedido = Pedido.builder()
                .fecha(LocalDate.now())
                .usuario(usuario)
                .formaPago(formaPago)
                .estado(Estado.PENDIENTE)
                .build();
        for (DetallePedido detalle : detalles) {
            pedido.agregarDetalle(detalle);
        }

        try {
            Pedido pedidoGuardado = pedidoRepository.crearPedidoConDetalles(pedido);

            System.out.println("Pedido creado correctamente.");
            System.out.println("ID del pedido: " + pedidoGuardado.getId());
            System.out.println("Usuario: " +
                    pedidoGuardado.getUsuario().getNombre() + " " +
                    pedidoGuardado.getUsuario().getApellido()
            );
            System.out.println("Total: $" + pedidoGuardado.getTotal());

            System.out.println("-- DETALLES DEL PEDIDO --");

            for (DetallePedido detalle : pedidoGuardado.getDetalles()) {

                System.out.println(
                        "Producto: " + detalle.getProducto().getNombre()
                                + " | Cantidad: " + detalle.getCantidad()
                                + " | Subtotal: $" + detalle.getSubTotal()
                );
            }
        } catch (RuntimeException e) {
            System.out.println("Error al crear el pedido: " + e.getMessage());
        }
    }

    public void modificarEstadoPedido(){
            sc.nextLine();

            System.out.println("-- MODIFICAR ESTADO DE PEDIDO --");

            System.out.print("Ingrese la ID del pedido: ");
            Long idPedido = Long.parseLong(sc.nextLine());

            Optional<Pedido> pedidoOpcional = pedidoRepository.buscarPorId(idPedido);

            if (pedidoOpcional.isEmpty() || pedidoOpcional.get().isEliminado()) {
                System.out.println("Error: pedido no encontrado o dado de baja.");
                return;
            }

            Pedido pedido = pedidoOpcional.get();

            System.out.println("Pedido encontrado.");
            System.out.println("Estado actual: " + pedido.getEstado());

        Estado nuevoEstado = null;

        while (nuevoEstado == null) {

            System.out.println("""
            NUEVO ESTADO:
            1 - PENDIENTE
            2 - CONFIRMADO
            3 - TERMINADO
            4 - CANCELADO
            """);

            System.out.print("Seleccione el nuevo estado: ");
            String opcion = sc.nextLine().trim();

            switch (opcion) {
                case "1" -> nuevoEstado = Estado.PENDIENTE;
                case "2" -> nuevoEstado = Estado.CONFIRMADO;
                case "3" -> nuevoEstado = Estado.TERMINADO;
                case "4" -> nuevoEstado = Estado.CANCELADO;
                default -> System.out.println("Opción inválida. Intente nuevamente.");
            }
        }
        pedido.setEstado(nuevoEstado);

        Pedido pedidoActualizado = pedidoRepository.guardar(pedido);

        System.out.println("Pedido actualizado correctamente. ID: " + pedidoActualizado.getId() + " | Nuevo estado: " + pedidoActualizado.getEstado());
        }

    public void pedidoPorEstado() {
            sc.nextLine();

            System.out.println("-- PEDIDOS POR ESTADO --");

            Estado estado = null;

            while (estado == null) {
                System.out.println("""
                Seleccione el estado:
                1 - PENDIENTE
                2 - CONFIRMADO
                3 - TERMINADO
                4 - CANCELADO
                """);

                System.out.print("Opción: ");
                String opcion = sc.nextLine().trim();

                switch (opcion) {
                    case "1" -> estado = Estado.PENDIENTE;
                    case "2" -> estado = Estado.CONFIRMADO;
                    case "3" -> estado = Estado.TERMINADO;
                    case "4" -> estado = Estado.CANCELADO;
                    default -> System.out.println("Opción inválida.");
                }
            }

            System.out.println("Estado seleccionado: " + estado);

        List<Pedido> pedidos = pedidoRepository.buscarPorEstado(estado);

        if (pedidos.isEmpty()) {
            System.out.println("No hay pedidos activos con el estado: " + estado);
            return;
        }

        System.out.println("-- PEDIDOS " + estado + " --");

        for (Pedido pedido : pedidos) {
            System.out.println("ID: " + pedido.getId() + " | Fecha: " + pedido.getFecha() + " | Usuario: " + pedido.getUsuario().getNombre() + " " + pedido.getUsuario().getApellido() + " | Total: $" + pedido.getTotal());
        }
        }

    public void bajaPedido(){
        sc.nextLine();

        System.out.println("-- BAJA DE PEDIDO --");

        System.out.print("Ingrese la ID del pedido a dar de baja: ");
        Long idPedido = Long.parseLong(sc.nextLine());

        Optional<Pedido> pedidoOpcional = pedidoRepository.buscarPorId(idPedido);

        if (pedidoOpcional.isEmpty() || pedidoOpcional.get().isEliminado()) {
            System.out.println("Error: el pedido no existe o ya fue dado de baja.");
            return;
        }

        Pedido pedido = pedidoOpcional.get();

        pedidoRepository.eliminarLogico(pedido.getId());

        System.out.println("Pedido dado de baja correctamente. ID: " + pedido.getId() + " | Total: $" + pedido.getTotal());
    }

    public void pedidoPorUsuario(){
        sc.nextLine();

        System.out.println("-- PEDIDOS POR USUARIO --");

        List<Usuario> usuariosActivos = usuarioRepository.listarActivos();

        if (usuariosActivos.isEmpty()) {
            System.out.println("No hay usuarios activos.");
            return;
        }

        mostrarListaUsu();

        System.out.print("Ingrese la ID del usuario: ");
        Long idUsuario = Long.parseLong(sc.nextLine());

        Optional<Usuario> usuarioOpcional = usuarioRepository.buscarPorId(idUsuario);

        if (usuarioOpcional.isEmpty() || usuarioOpcional.get().isEliminado()) {
            System.out.println("Error: usuario no encontrado o dado de baja.");
            return;
        }

        Usuario usuario = usuarioOpcional.get();

        System.out.println("Pedidos activos de: " + usuario.getNombre() + " " + usuario.getApellido());

        List<Pedido> pedidos = usuarioRepository.buscarPorUsuario(idUsuario);

        if (pedidos.isEmpty()) {
            System.out.println("El usuario no tiene pedidos activos.");
            return;
        }

        for (Pedido pedido : pedidos) {
            System.out.println(
                    "ID: " + pedido.getId()
                            + " | Fecha: " + pedido.getFecha()
                            + " | Estado: " + pedido.getEstado()
                            + " | Forma de pago: " + pedido.getFormaPago()
                            + " | Total: $" + pedido.getTotal()
            );
        }


    }

    private List<Producto> mostrarProductosDisponibles() {

            List<Producto> productosActivos = productoRepository.listarActivos();

            List<Producto> disponibles = productosActivos.stream()
                    .filter(p -> Boolean.TRUE.equals(p.getDisponible()))
                    .filter(p -> p.getStock() > 0)
                    .toList();

            if (disponibles.isEmpty()) {
                System.out.println("No hay productos disponibles con stock.");
                return disponibles;
            }

            System.out.println("-- PRODUCTOS DISPONIBLES --");

            for (Producto p : disponibles) {
                System.out.println("ID: " + p.getId() + " | Producto: " + p.getNombre() + " | Precio: " + p.getPrecio() + " | Stock disponible: " + p.getStock());
            }
            return disponibles;
        }


    //Funciones del Menu de Reportes (Total Facturado)

    public void totalFacturado() {
        System.out.println("-- TOTAL FACTURADO --");

        List<Pedido> pedidosTerminados =
                pedidoRepository.buscarPorEstado(Estado.TERMINADO);

        double totalFacturado = pedidosTerminados.stream()
                .mapToDouble(Pedido::getTotal)
                .sum();

        System.out.printf("Total facturado: $%.2f%n", totalFacturado);
    }

}


