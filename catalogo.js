const products = [
  {
    "id": 1,
    "name": "Estaca solar multicolor",
    "price": 6000,
    "cat": "Solar",
    "img": "img/producto-01.webp",
    "desc": "Iluminación exterior solar. Oferta: 2 por $10.000. Imagen referencial editada.",
    "variants": []
  },
  {
    "id": 2,
    "name": "Luces solares – Esferas",
    "price": 1850,
    "cat": "Solar",
    "img": "img/producto-02.webp",
    "desc": "Guirnalda decorativa con recarga solar. Oferta para seguidores.",
    "variants": []
  },
  {
    "id": 3,
    "name": "Luces solares – Gotitas",
    "price": 1850,
    "cat": "Solar",
    "img": "img/producto-03.webp",
    "desc": "Guirnalda decorativa con recarga solar. Oferta para seguidores.",
    "variants": []
  },
  {
    "id": 4,
    "name": "Luces solares – Estrellas y lunas",
    "price": 1850,
    "cat": "Solar",
    "img": "img/producto-04.webp",
    "desc": "Guirnalda decorativa con recarga solar. Oferta para seguidores.",
    "variants": []
  },
  {
    "id": 6,
    "name": "Luces solares – Estrellas doradas",
    "price": 1850,
    "cat": "Solar",
    "img": "img/producto-06.webp",
    "desc": "Guirnalda decorativa con recarga solar. Oferta para seguidores.",
    "variants": []
  },
  {
    "id": 7,
    "name": "Luces solares – Flores",
    "price": 1850,
    "cat": "Solar",
    "img": "img/producto-07.webp",
    "desc": "Guirnalda decorativa con recarga solar. Oferta para seguidores.",
    "variants": []
  },
  {
    "id": 8,
    "name": "Luces solares – Rosas",
    "price": 1850,
    "cat": "Solar",
    "img": "img/producto-08.webp",
    "desc": "Guirnalda decorativa con recarga solar. Oferta para seguidores.",
    "variants": []
  },
  {
    "id": 9,
    "name": "Luces solares – Piñas decorativas",
    "price": 1850,
    "cat": "Solar",
    "img": "img/producto-09.webp",
    "desc": "Guirnalda decorativa con recarga solar. Oferta para seguidores.",
    "variants": []
  },
  {
    "id": 11,
    "name": "Dron Combat F-56",
    "price": 12000,
    "cat": "Tecnología",
    "img": "img/producto-11.webp",
    "desc": "Control remoto 2,4 GHz, batería recargable, luces LED y giros 360°. Edad indicada: 14+.",
    "variants": []
  },
  {
    "id": 13,
    "name": "Foco solar 300W",
    "price": 19990,
    "cat": "Solar",
    "img": "img/producto-13.webp",
    "desc": "Potencia anunciada 300W, panel solar y luz fija. Imagen referencial mejorada.",
    "variants": []
  },
  {
    "id": 24,
    "name": "Cargador 20 W USB-C a Lightning para iPhone",
    "price": 10990,
    "cat": "Tecnología",
    "img": "img/producto-24.webp",
    "desc": "Adaptador de pared y cable USB-C a Lightning, carga rápida según compatibilidad. Potencia anunciada de 20 W; autenticidad y certificación por confirmar. Imagen referencial mejorada.",
    "variants": []
  },
  {
    "id": 25,
    "name": "Cargador 45 W USB-C a USB-C",
    "price": 10990,
    "cat": "Tecnología",
    "img": "img/producto-25.webp",
    "desc": "Adaptador de pared y cable USB-C a USB-C, carga rápida según equipo compatible. Potencia anunciada de 45 W; autenticidad y certificación por confirmar. Imagen referencial mejorada.",
    "variants": []
  },
  {
    "id": 26,
    "name": "TV Box MXQ Pro 5G",
    "price": 35000,
    "cat": "Tecnología",
    "img": "img/producto-26.webp",
    "desc": "Android, HDMI y Wi-Fi según embalaje. Resolución efectiva y memoria por confirmar.",
    "variants": []
  },
  {
    "id": 27,
    "name": "Power Bank VIDVIE PB7024",
    "price": 15990,
    "cat": "Tecnología",
    "img": "img/producto-27.webp",
    "desc": "10.000 mAh, carga magnética inalámbrica y hasta 20W por cable según descripción. Potencia por confirmar.",
    "variants": []
  },
  {
    "id": 28,
    "name": "Cámara Wi-Fi interior TASBEL",
    "price": null,
    "cat": "Seguridad",
    "img": "img/producto-28.webp",
    "desc": "Cabezal orientable y base de instalación.",
    "variants": []
  },
  {
    "id": 29,
    "name": "Cámara IP doble lente TASBEL",
    "price": null,
    "cat": "Seguridad",
    "img": "img/producto-29.webp",
    "desc": "Modelo exterior según embalaje, doble lente y Wi-Fi.",
    "variants": []
  },
  {
    "id": 30,
    "name": "Cámara Wi-Fi domo TASBEL",
    "price": null,
    "cat": "Seguridad",
    "img": "img/producto-30.webp",
    "desc": "Modelo con dos antenas externas y soporte.",
    "variants": []
  },
  {
    "id": 31,
    "name": "Kit Smartwatch ZT-40 Ultra 2",
    "price": 14990,
    "cat": "Tecnología",
    "img": "img/producto-31.webp",
    "desc": "Kit con smartwatch, parlante Bluetooth, micrófono y correas. Imagen referencial.",
    "variants": []
  },
  {
    "id": 32,
    "name": "Kit Smartwatch AEMAI YX96",
    "price": 14990,
    "cat": "Tecnología",
    "img": "img/producto-32.webp",
    "desc": "Kit con smartwatch y audífonos. Consultar con la tienda si incluye mini parlante. Imagen referencial.",
    "variants": []
  },
  {
    "id": 33,
    "name": "Kit Smartwatch AS15PLUS",
    "price": 14990,
    "cat": "Tecnología",
    "img": "img/producto-33.webp",
    "desc": "Kit con mini ventilador portátil, smartwatch y audífonos inalámbricos. Imagen referencial.",
    "variants": []
  },
  {
    "id": 34,
    "name": "Foco solar TASBEL 1000 W con sensor",
    "price": 26000,
    "cat": "Solar",
    "img": "img/producto-34.webp",
    "desc": "Foco solar con sensor de movimiento, luz fija, panel y control remoto. Potencia anunciada de 1000 W; rendimiento según fabricante. Imagen referencial mejorada.",
    "variants": []
  },
  {
    "id": 35,
    "name": "Ventilador de techo grande de 5 aspas",
    "price": 6000,
    "cat": "Hogar y jardín",
    "img": "img/producto-35.webp",
    "desc": "Ventilador de techo de 5 aspas, tamaño grande, anunciado como de bajo consumo. Imagen referencial mejorada.",
    "variants": []
  },
  {
    "id": 36,
    "name": "Foco solar portátil 1000 W con power bank",
    "price": 7500,
    "cat": "Solar",
    "img": "img/producto-36.webp",
    "desc": "Potencia anunciada de 1000 W. Luz fija, cálida, fría y de emergencia; función power bank y autonomía de hasta 4 horas según condiciones de uso. Imagen referencial mejorada.",
    "variants": []
  },
  {
    "id": 37,
    "name": "Cámara Wi-Fi Full HD 360°",
    "price": 20000,
    "cat": "Seguridad",
    "img": "img/producto-37.webp",
    "desc": "Visión nocturna a color, sirena antirrobo y visión 360°. Permite vincular hasta 4 celulares simultáneamente, según especificaciones del vendedor. Imagen referencial mejorada.",
    "variants": []
  },
  {
    "id": 38,
    "name": "Dispensador de agua recargable USB-C",
    "price": 5000,
    "cat": "Hogar y jardín",
    "img": "img/producto-38.webp",
    "desc": "Dispensador eléctrico negro para bidones de agua, recargable mediante cable USB-C. Imagen referencial mejorada.",
    "variants": []
  },
  {
    "id": 39,
    "name": "Dispensador de agua recargable",
    "price": 3500,
    "cat": "Hogar y jardín",
    "img": "img/producto-39.webp",
    "desc": "Dispensador eléctrico recargable, modelo blanco y negro con boquilla metálica para bidón. Imagen referencial mejorada.",
    "variants": []
  },
  {
    "id": 40,
    "name": "Cámara solar con chip y Wi-Fi Full HD",
    "price": 45000,
    "cat": "Seguridad",
    "img": "img/producto-40.webp",
    "desc": "Cámara solar independiente con chip, sensor de movimiento, sirena antirrobo, visión 360°, Wi-Fi y Full HD, según especificaciones del vendedor. Consultar compatibilidad del chip y conexión. Imagen referencial mejorada.",
    "variants": []
  },
  {
    "id": 41,
    "name": "Pesa digital Bluetooth con aplicación",
    "price": 7500,
    "cat": "Cuidado personal",
    "img": "img/producto-41.webp",
    "desc": "Pesa digital de vidrio con pantalla y conexión Bluetooth a una aplicación compatible. Teléfono no incluido. Imagen referencial mejorada.",
    "variants": []
  },
  {
    "id": 42,
    "name": "Cable USB-C a Lightning para iPhone",
    "price": 3800,
    "cat": "Tecnología",
    "img": "img/producto-42.webp",
    "desc": "Cable de carga rápida USB-C a Lightning, 1 m según embalaje. Compatibilidad y autenticidad por confirmar. Imagen referencial mejorada.",
    "variants": []
  },
  {
    "id": 43,
    "name": "Manguera retráctil con pistola de riego",
    "price": 5500,
    "cat": "Hogar y jardín",
    "img": "img/producto-43.webp",
    "desc": "Manguera extensible con pistola y conectores. Longitud anunciada de 22,5 m; medida por confirmar (la imagen de referencia muestra caja de 50 pies). Imagen referencial mejorada.",
    "variants": []
  },
  {
    "id": 44,
    "name": "Foco solar PEMIN 3000 W con control remoto",
    "price": 20000,
    "cat": "Solar",
    "img": "img/producto-44.webp",
    "desc": "Foco solar con panel y control remoto. Potencia anunciada de 3000 W; luz fija durante la noche según nivel de carga y condiciones de uso. Imagen referencial mejorada.",
    "variants": []
  },
  {
    "id": 45,
    "name": "Tira LED RGB 5 metros con control remoto",
    "price": 4500,
    "cat": "Iluminación LED",
    "img": "img/producto-45.webp",
    "desc": "Tira LED multicolor RGB de 5 metros con control remoto. Imagen referencial mejorada.",
    "variants": []
  },
  {
    "id": 46,
    "name": "Guirnalda eléctrica 10 metros, 10 ampolletas",
    "price": 12990,
    "cat": "Iluminación LED",
    "img": "img/producto-46.webp",
    "desc": "Guirnalda eléctrica de 10 metros con 10 ampolletas de luz cálida para decoración. Imagen referencial mejorada.",
    "variants": []
  },
  {
    "id": 47,
    "name": "Máquina de afeitar TASBEL LZ-688 3 en 1",
    "price": 8500,
    "cat": "Cuidado personal",
    "img": "img/producto-47.webp",
    "desc": "Kit de aseo personal recargable 3 en 1: afeitadora, recortadora de precisión y recortadora nasal según embalaje. Imagen referencial mejorada.",
    "variants": []
  },
  {
    "id": 48,
    "name": "Colgante solar decorativo multicolor",
    "price": 5000,
    "cat": "Solar",
    "img": "img/producto-48-libelulas.webp",
    "desc": "Colgante solar multicolor en cuatro diseños. Selecciona tu diseño favorito. Precio por unidad. Imagen referencial mejorada.",
    "variants": [
      "Libélulas",
      "Estrellas",
      "Copos",
      "Mariposas"
    ],
    "variantImages": {
      "Libélulas": "img/producto-48-libelulas.webp",
      "Estrellas": "img/producto-48-estrellas.webp",
      "Copos": "img/producto-48-copos.webp",
      "Mariposas": "img/producto-48-mariposas.webp"
    }
  },
  {
    "id": 49,
    "name": "Linterna recargable de largo alcance",
    "price": 5000,
    "cat": "Iluminación LED",
    "img": "img/producto-49.webp",
    "desc": "Linterna recargable USB, de largo alcance anunciado, zoom telescópico, indicador de batería y varios modos de luz según información del vendedor. Imagen referencial mejorada.",
    "variants": []
  }
];
