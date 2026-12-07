# Dossier de React Native con Expo y Android Studio

### Somil Vasandani Dhanwani 2ºDAM

## Práctica 1.
Una vez configurado e instalado lo pedido, he modificado el `src/app/index.tsx` (cambié el color de fondo a rojo) y el resultado es el siguiente:

![](./capturas/practica1.png)

### Paso 2. Contador

![](./capturas/practica1.2.png)

## Práctica 2.

Para llevar a cabo esta práctica, modifiqué el codigo anterior por el siguiente código:

```react
import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function ContadorScreen() {
  const [contador, setContador] = useState(0);

  return (
    <View style={styles.pantalla}>
      <View style={styles.caja}>
        <Text style={styles.texto}>Contador: {contador}</Text>
        <Button title="Incrementar" onPress={() => setContador(n => n + 1)} />
        <View style={styles.separacion} />
        <Button title="Decrementar" onPress={() => setContador(n => n - 1)} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  pantalla: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  caja: {
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'royalblue',
    backgroundColor: 'aliceblue',
    borderRadius: 15,
    padding: 20,
  },
  texto: {
    fontSize: 18,
    marginBottom: 10,
  },
  separacion: {
    height: 10,
  },
});

```

Resultado:

![](./capturas/practica2.png)

## Práctica 3. InicioScreen y estilos separados

En esta práctica he reorganizado la estructura del proyecto separando las pantallas en la carpeta `src/screens/` y dejando `src/app/` únicamente para gestionar las rutas de Expo Router:

- `src/screens/HolaMundoScreen.tsx`: Guarda la pantalla de la Práctica 1 para no perder el ejercicio anterior.
- `src/screens/InicioScreen.tsx`: Contiene la lógica y los estilos (`StyleSheet.create()`) del contador de la Práctica 2.
- `src/app/index.tsx`: Importa y muestra `<InicioScreen />` como pantalla principal.

Código de `src/app/index.tsx`:

```tsx
import InicioScreen from '../screens/InicioScreen';

export default function Index() {
  return <InicioScreen />;
}
```

Además, he dejado preparado el componente reutilizable `src/components/Caja.tsx` para trabajar con Flexbox en las siguientes prácticas.

El resultado es el mismo que el de la práctica anterior debido a que solo he reorganizado la estructura.

## Práctica 4. Tres cajas

En esta práctica he creado la pantalla `src/screens/PrincipalScreen.tsx` siguiendo el diseño del dossier: un fondo gris con el título amarillo «Contenedor Principal» y un escenario interior con `flex: 1` donde se apilan tres componentes `Caja` de 100 × 100 con borde negro y distintos colores pasados por propiedades (`bg`).

Código de `src/screens/PrincipalScreen.tsx`:

```tsx
import { StyleSheet, Text, View } from 'react-native';
import Caja from '../components/Caja';

export default function PrincipalScreen() {
  return (
    <View style={styles.pantalla}>
      <Text style={styles.titulo}>Contenedor Principal</Text>
      <View style={styles.escenario}>
        <Caja bg="#9e826c" />
        <Caja bg="#899bd9" />
        <Caja bg="#107c10" />
      </View>
    </View>
  );
}
```

Resultado:

![](./capturas/practica4.png)

## Práctica 5. Modificar flex dinámicamente

Para no perder la práctica anterior, he creado el componente `src/components/CajaFlex.tsx` y la pantalla `src/screens/Practica5Screen.tsx`. Cada caja mantiene su propio estado independiente (`valorFlex`) y cuenta con dos botones (`+` y `-`) que modifican su proporción evitando valores negativos mediante `Math.max(0, n - 1)`. Además, he sustituido la altura fija por `minHeight` para que se aprecie cómo se reparten el espacio libre del escenario.

Código de `src/components/CajaFlex.tsx`:

```tsx
import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

type Props = { nombre: string; bg?: string };

export default function CajaFlex({ nombre, bg = 'green' }: Props) {
  const [valorFlex, setValorFlex] = useState(0);

  return (
    <View style={[styles.caja, { backgroundColor: bg, flex: valorFlex }]}>
      <Text style={styles.texto}>{nombre} (flex: {valorFlex})</Text>
      <View style={styles.botones}>
        <Button title="-" color="#d9534f" onPress={() => setValorFlex(n => Math.max(0, n - 1))} />
        <Button title="+" color="#2e7d32" onPress={() => setValorFlex(n => n + 1)} />
      </View>
    </View>
  );
}
```

Resultado:

![](./capturas/practica5.png)

## Práctica 6. Sustituir los botones

Para mantener intacta la práctica anterior, he creado el componente `src/components/CajaTouch.tsx` y la pantalla `src/screens/Practica6Screen.tsx`. En cada caja he sustituido los botones nativos por componentes táctiles personalizados:
* **`TouchableHighlight`** para `flex + 1`: muestra un resaltado oscuro al pulsar (`underlayColor`), lanza una alerta con `Alert.alert()` e incrementa el valor de `flex`.
* **`TouchableOpacity`** para `flex - 1`: reduce su opacidad al pulsar y disminuye el valor de `flex` sin bajar de cero.

Código de los botones en `src/components/CajaTouch.tsx`:

```tsx
<TouchableOpacity
  style={[styles.boton, styles.botonRestar]}
  activeOpacity={0.6}
  onPress={() => setValorFlex((n) => Math.max(0, n - 1))}
>
  <Text style={styles.textoBoton}>- 1</Text>
</TouchableOpacity>

<TouchableHighlight
  style={[styles.boton, styles.botonSumar]}
  underlayColor="#1b5e20"
  onPress={incrementar}
>
  <Text style={styles.textoBoton}>+ 1</Text>
</TouchableHighlight>
```

Resultado (mostrando la alerta al incrementar):

![](./capturas/practica6.png)

## Práctica 7. Nombre y estilos personalizados

Para conservar la práctica anterior sin modificaciones, he creado `src/components/CajaPersonalizada.tsx` y la pantalla `src/screens/Practica7Screen.tsx`. El componente recibe una propiedad opcional `style?: StyleProp<ViewStyle>` que se combina al final del arreglo de estilos (`[styles.caja, { backgroundColor: bg, flex: valorFlex }, style]`), permitiendo sobrescribir el borde y el radio desde la pantalla padre.

Código de uso en `src/screens/Practica7Screen.tsx`:

```tsx
<CajaPersonalizada nombre="Caja A" bg="#9e826c" />
<CajaPersonalizada
  nombre="Caja B"
  bg="#899bd9"
  style={{ borderRadius: 20, borderWidth: 7, borderColor: '#1e3a8a' }}
/>
<CajaPersonalizada
  nombre="Caja C"
  bg="#4caf50"
  style={{ borderRadius: 35, borderStyle: 'dashed', borderWidth: 3 }}
/>
```

Resultado:

![](./capturas/practica7.png)

## Práctica 8. Círculos dinámicos

Para mantener las prácticas anteriores sin modificaciones, he creado `src/screens/Practica8Screen.tsx` y la he enlazado en el índice principal. La pantalla parte de un escenario vacío y dispone de tres controles personalizados con `TouchableOpacity` para añadir círculos de color variable (limitando cada canal RGB mediante `Math.min(255, valor)`) y alternar dinámicamente las propiedades Flexbox `flexWrap` (`wrap`/`nowrap`) y `flexDirection` (`row`/`column`).

Código principal en `src/screens/Practica8Screen.tsx`:

```tsx
const agregarCirculo = () => {
  const n = circulos.length;
  const r = Math.min(255, Math.max(130, 190 - n * 15 + Math.max(0, (n - 4) * 28)));
  const g = Math.min(255, Math.max(165, 210 + n * 15 - Math.max(0, (n - 4) * 25)));
  const b = Math.min(255, Math.max(130, 185 - n * 12 + Math.max(0, (n - 3) * 25)));

  setCirculos((prev) => [...prev, `rgb(${r}, ${g}, ${b})`]);
};
```

```tsx
<View
  style={[
    styles.escenario,
    { flexDirection: direccion, flexWrap: ajuste },
  ]}
>
  {circulos.map((color, index) => (
    <View
      key={index}
      style={[styles.circulo, { backgroundColor: color }]}
    >
      <Text style={styles.textoCirculo}>C {index + 1}</Text>
    </View>
  ))}
</View>
```

**Problema encontrado y solución:** Al probar la pantalla en el emulador, el botón superior `AGREGAR CÍRCULO` quedaba cubierto por la barra de estado y la cámara frontal de Android, impidiendo pulsarlo. Se resolvió envolviendo la vista en `SafeAreaView` (`react-native-safe-area-context`) con `edges={['top', 'left', 'right']}`.

Resultado:

![](./capturas/practica8.png)


![](./capturas/practica8-nowrap-column.png)


![](./capturas/practica8-nowrap-row.png)

## Práctica 9 - Alineación Flexbox y componente Image

En esta práctica se trabaja la distribución dinámica de elementos en pantalla mediante Flexbox y la carga de imágenes desde distintas fuentes en React Native.

### Funcionalidades implementadas
* **Control de `justifyContent`:** Uso de un campo de texto (`TextInput`) para escribir y aplicar en tiempo real valores de alineación sobre el eje principal (`flex-start`, `flex-end`, `center`, `space-between`, `space-around`, `space-evenly`).
* **Control de `alignItems`:** Botonera interactiva (`TouchableOpacity`) que permite alternar la alineación en el eje secundario (`stretch`, `center`, `flex-start`, `flex-end`).
* **Carga de imágenes (`Image`):** Combinación de recursos locales importados mediante `require()` y recursos externos cargados a través de su URL con la propiedad `{ uri: '...' }`.

### Capturas

#### Práctica 9 - Control de alineación e imágenes
![Práctica 9](./capturas/practica9.png)

#### Práctica 9.1 - Selector de imagen aleatoria
En esta variante se gestiona un arreglo de imágenes locales mediante `useState`, mostrando una imagen distinta de forma aleatoria cada vez que se pulsa el botón y ajustando su escala con `resizeMode="contain"`.

![Práctica 9.1](./capturas/practica9.1.png)

## Práctica 10. Calculadora

Para conservar intactas las prácticas anteriores, he creado el componente reutilizable `src/components/TeclaCalculadora.tsx`, la pantalla principal `src/screens/CalculadoraScreen.tsx` y su ruta correspondiente en `src/app/practica10.tsx`. La interfaz reproduce el diseño de referencia utilizando Flexbox para organizar las filas de botones y estados (`useState` y `useRef`) para gestionar los operandos y la operación activa sin recurrir a `eval()`.

- **`src/components/TeclaCalculadora.tsx`**: Componente táctil construido con `TouchableOpacity` que adapta su color de fondo (gris claro `#9B9B9B`, gris oscuro `#2D2D2D` o naranja `#FF9427`) y su ancho doble para el botón `0`.
- **`src/screens/CalculadoraScreen.tsx`**: Contiene la pantalla de resultado con `adjustsFontSizeToFit`, la distribución de teclas y la lógica aritmética (`+`, `-`, `x`, `/`, `±`, `%` y `AC`).

Código de `src/components/TeclaCalculadora.tsx`:

```tsx
import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

interface Props {
  texto: string;
  color?: '#2D2D2D' | '#9B9B9B' | '#FF9427';
  anchoDoble?: boolean;
  accion: (textoNumero: string) => void;
}

export const TeclaCalculadora = ({
  texto,
  color = '#2D2D2D',
  anchoDoble = false,
  accion,
}: Props) => {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={() => accion(texto)}
      style={[
        styles.boton,
        {
          backgroundColor: color,
          width: anchoDoble ? 168 : 76,
        },
      ]}
    >
      <Text
        style={[
          styles.botonTexto,
          {
            color: color === '#9B9B9B' ? '#000000' : '#FFFFFF',
            textAlign: anchoDoble ? 'left' : 'center',
            paddingLeft: anchoDoble ? 28 : 0,
          },
        ]}
      >
        {texto}
      </Text>
    </TouchableOpacity>
  );
};
```

Código principal de cálculo en `src/screens/CalculadoraScreen.tsx`:

```tsx
const calcular = () => {
  const num1 = Number(numero);
  const num2 = Number(numeroAnterior);

  if (ultimaOperacion.current === undefined || isNaN(num1) || isNaN(num2)) return;

  switch (ultimaOperacion.current) {
    case Operadores.sumar:
      setNumero(`${num1 + num2}`);
      break;
    case Operadores.restar:
      setNumero(`${num2 - num1}`);
      break;
    case Operadores.multiplicar:
      setNumero(`${num1 * num2}`);
      break;
    case Operadores.dividir:
      setNumero(num1 === 0 ? 'Error' : `${num2 / num1}`);
      break;
  }

  setNumeroAnterior('0');
  ultimaOperacion.current = undefined;
};
```

**Problema encontrado y solución:** Al configurar `<StatusBar backgroundColor="#000000" barStyle="light-content" />`, TypeScript marcaba en rojo la propiedad `backgroundColor` debido al modo Edge-to-Edge de Expo. Se solucionó eliminando dicha propiedad y aplicando el fondo negro directamente al contenedor principal junto con `StatusBar.currentHeight` en Android.

Resultado:

![Práctica 10](./capturas/practica10.png)

## Práctica 11. Hook personalizado para la calculadora

En esta práctica he separado la lógica de la calculadora de su interfaz mediante la creación de un hook personalizado llamado `useCalculadora.ts`. De esta manera, he mantenido el funcionamiento de la Práctica 10, pero he organizado mejor el código, separando los estados y las funciones de la pantalla principal.

### Funcionalidades implementadas

- **Creación del hook personalizado (`useCalculadora.ts`):** He creado el archivo `src/hooks/useCalculadora.ts` para trasladar toda la lógica de la calculadora.
- **Gestión de estados (`useState`):** El hook mantiene los estados `numero` y `numeroAnterior`, que almacenan los operandos utilizados en las operaciones.
- **Gestión de referencias (`useRef`):** He utilizado `useRef` para conservar la última operación seleccionada (`sumar`, `restar`, `multiplicar` o `dividir`) sin provocar renderizados adicionales.
- **Extracción de funciones:** He trasladado al hook las funciones `limpiar`, `construirNumero`, `positivoNegativo`, `calcularPorcentaje`, `botonDividir`, `botonMultiplicar`, `botonRestar`, `botonSumar` y `calcular`.
- **Integración en la pantalla:** He modificado `src/screens/CalculadoraScreen.tsx` para importar y utilizar `useCalculadora()`, obteniendo de él los estados y las funciones necesarios para controlar los botones.
- **Conservación del componente reutilizable:** He mantenido `src/components/TeclaCalculadora.tsx` sin modificaciones, ya que sigue encargándose de representar las teclas y gestionar sus pulsaciones.

### Organización de los archivos

- `src/hooks/useCalculadora.ts`: Contiene los estados, las referencias y las funciones que controlan el funcionamiento de la calculadora.
- `src/screens/CalculadoraScreen.tsx`: Contiene la interfaz gráfica y utiliza el hook personalizado.
- `src/components/TeclaCalculadora.tsx`: Mantiene el componente reutilizable de las teclas.

### Resultado

La calculadora mantiene el diseño y las operaciones de la Práctica 10, pero ahora tiene el código mejor organizado y separado en archivos según su responsabilidad.


## Práctica 12. Color aleatorio con confirmación

En esta práctica he creado una pantalla que permite cambiar el color de fondo de forma aleatoria, mostrando una alerta para confirmar si quiero aplicar el nuevo color. También he añadido la posibilidad de escribir un color manualmente mediante un cuadro de diálogo creado con `Modal` y `TextInput`, evitando depender de paquetes nativos de terceros.

### Funcionalidades implementadas

- **Selección aleatoria de colores:** He creado una lista de colores y utilizo `Math.random()` y `Math.floor()` para seleccionar uno al azar.
- **Confirmación del cambio:** Al pulsar el botón «Cambiar de color», aparece una alerta (`Alert.alert`) indicando el color propuesto, con las opciones «Aceptar» y «Cancelar».
- **Aplicación del color:** Si pulso «Aceptar», se actualiza el fondo de la pantalla mediante `setFondo()`. Si pulso «Cancelar», se conserva el color anterior.
- **Introducción manual de colores:** He añadido un botón «Escribir un color» que abre una ventana de diálogo mediante el componente `Modal`.
- **Uso de `TextInput`:** Dentro del diálogo he incorporado un campo de texto para escribir el nombre de un color CSS.
- **Control de la ventana:** He añadido los botones «Cancelar» y «Aceptar» para cerrar el diálogo o aplicar el color introducido.

### Componentes y estados utilizados

- `useState`: Permite controlar el color de fondo, la visibilidad del diálogo y el texto del color introducido.
- `Alert`: Muestra la alerta de confirmación del cambio de color.
- `Modal`: Crea una ventana de diálogo compatible con Expo y Android.
- `TextInput`: Permite introducir manualmente el color.
- `Button`: Permite ejecutar las acciones de cambiar el color, escribirlo, aceptar o cancelar.

### Organización de los archivos

- `screens/Practica12Screen.tsx`: Contiene la pantalla, los estados, las funciones y los componentes necesarios para realizar la práctica.

### Resultado

He conseguido crear una pantalla que permite cambiar el fondo a un color aleatorio previa confirmación. También puedo introducir manualmente un color y aplicarlo mediante un diálogo personalizado.

![Práctica 12 color aleatorio](./capturas/practica12.png)

![Práctica 12 introducir color](./capturas/practica12-intro-color.png)

## Práctica 13. Introducir el color

En esta práctica he creado una pantalla que permite introducir manualmente un color mediante un diálogo personalizado. Cuando escribo un color válido y pulso «Aceptar», el fondo de la pantalla cambia. Si pulso «Cancelar», se cierra el diálogo sin modificar el fondo.

También he incorporado un componente `Switch` para practicar el uso de controles booleanos en React Native.

### Funcionalidades implementadas

- **Introducción manual de colores:** He añadido un botón «Introducir color» que abre una ventana de diálogo mediante el componente `Modal`.
- **Uso de `TextInput`:** He incorporado un campo de texto para escribir el nombre de un color CSS o un código hexadecimal.
- **Validación del color:** He creado una comprobación para aceptar nombres de colores incluidos en la lista o códigos hexadecimales válidos de tres o seis caracteres.
- **Aplicación del color:** Si el valor introducido es válido y pulso «Aceptar», se actualiza el fondo mediante `setFondo()`.
- **Cancelación del diálogo:** Si pulso «Cancelar», se cierra la ventana sin cambiar el color de fondo.
- **Control de errores:** Si el campo está vacío o el color no es válido, aparece una alerta informando del problema.
- **Uso de `Switch`:** He añadido un interruptor que permite activar o desactivar una opción. Su estado se controla mediante `value` y `onValueChange`, y su indicador cambia de color con `thumbColor`.

### Componentes y estados utilizados

- `useState`: Permite controlar el color de fondo, la visibilidad del diálogo, el texto introducido y el estado del interruptor.
- `Modal`: Crea una ventana de diálogo personalizada.
- `TextInput`: Permite escribir el color que se quiere aplicar.
- `Switch`: Permite activar o desactivar una opción.
- `Alert`: Muestra mensajes cuando el color introducido no es válido.
- `Button`: Permite abrir el diálogo, aceptar el color o cancelar la operación.

### Organización de los archivos

- `screens/Practica13Screen.tsx`: Contiene la pantalla, los estados, la validación del color y los componentes necesarios para realizar la práctica.

### Resultado

He conseguido crear una pantalla que permite introducir un color manualmente, comprobar que sea válido y aplicarlo al fondo. Además, he practicado el uso del componente `Switch` para controlar una opción mediante un interruptor.

![Práctica 13](./capturas/practica13.png)

## Práctica 14. Borde activado por Switch

### Objetivo
Reproducir un control mediante un componente `Switch` que permita activar y desactivar un borde rojo alrededor de la pantalla. Además, crear un formulario controlado para introducir los datos de una persona.

### Desarrollo

**1. Switch para activar el borde**

Se utiliza el componente `Switch` de React Native junto con `useState` para controlar si el borde está activado.

- Cuando está desactivado, el indicador es de color marrón.
- Cuando está activado, el indicador es de color naranja.
- Al activarlo, aparece un borde rojo alrededor de la pantalla.
- Al desactivarlo, el borde desaparece.

Se utilizan las propiedades `trackColor`, `thumbColor`, `value` y `onValueChange`.

**2. Formulario de persona**

Se crea un formulario controlado mediante `useState` con los siguientes campos:

- Nombre: campo de texto.
- Edad: campo numérico almacenado inicialmente como texto.
- Casado: interruptor de tipo `Switch`.
- Jubilado: interruptor de tipo `Switch`.

Se define el tipo `DatosPersona` para establecer los tipos de datos de cada campo.

**3. Actualización de los campos**

Se crea una función reutilizable llamada `cambiarCampo`, utilizando `keyof DatosPersona` y genéricos de TypeScript para actualizar los diferentes campos del formulario.

**4. Validación y envío**

Al pulsar el botón «Enviar formulario», se comprueba que:

- El nombre no esté vacío.
- La edad no esté vacía.
- La edad sea un número válido y mayor que cero.

Para convertir la edad se utiliza `Number()` y para comprobar que sea un número finito se utiliza `Number.isFinite()`.

Si los datos son correctos, se muestra una alerta con toda la información introducida. Si hay algún error, se muestra una alerta indicando qué debe corregirse.

### Componentes y conceptos utilizados

- `View`
- `Text`
- `TextInput`
- `Switch`
- `Button`
- `Alert`
- `StyleSheet`
- `useState`
- Tipos e interfaces de TypeScript
- Funciones genéricas
- Formularios controlados
- Validación de datos


### Resultado

![Práctica 14](./capturas/practica14.png)


## Práctica 15. Completar el formulario

### Objetivo
Completar el formulario de persona utilizando los componentes de React Native y mostrar los datos introducidos en un resumen final. Además, utilizar `FlatList` para representar una lista de personas.

### Desarrollo

**1. Formulario de persona**

Se crea un formulario controlado mediante `useState` con cuatro campos:

- Nombre: campo de texto mediante `TextInput`.
- Edad: campo numérico mediante `TextInput`.
- Casado: interruptor mediante `Switch`.
- Jubilado: interruptor mediante `Switch`.

Se utiliza el tipo `DatosPersona` para definir los tipos de datos de cada campo.

**2. Actualización de los campos**

Se implementa la función reutilizable `cambiarCampo`, utilizando `keyof DatosPersona` y genéricos de TypeScript para actualizar los valores del formulario.

**3. Validación y registro**

Al pulsar el botón «Añadir persona», se comprueba que:

- El nombre no esté vacío.
- La edad no esté vacía.
- La edad sea un número válido y mayor que cero.

Si los datos son correctos, se crea un objeto de tipo `Persona` y se añade al estado mediante `setPersonas`.

Después de registrar una persona, los campos del formulario se limpian.

**4. Lista de personas con FlatList**

Se utiliza `FlatList` para mostrar las personas registradas.

Se emplean las siguientes propiedades:

- `data`: contiene el array de personas.
- `renderItem`: representa los datos de cada persona.
- `keyExtractor`: identifica cada elemento mediante su ID.
- `ListHeaderComponent`: muestra el número de personas registradas.
- `ListEmptyComponent`: muestra un mensaje cuando la lista está vacía.
- `ItemSeparatorComponent`: añade separación entre los elementos.

**5. Resumen final**

Se incorpora el botón «Mostrar resumen final», que muestra mediante una alerta los datos de todas las personas registradas:

- Nombre.
- Edad.
- Estado civil.
- Situación de jubilación.

### Componentes y conceptos utilizados

- `View`
- `Text`
- `TextInput`
- `Switch`
- `Button`
- `FlatList`
- `Alert`
- `StyleSheet`
- `useState`
- Tipos y funciones genéricas de TypeScript.
- Formularios controlados.
- Validación de datos.
- Listas virtualizadas.

### Resultado

![Práctica 15](./capturas/practica15.png)

## Práctica 16. Lista de productos

Para mantener la práctica anterior sin modificaciones, he creado la pantalla `src/screens/Practica16Screen.tsx` sustituyendo la gestión de personas por un listado de productos con nombre, precio y stock. Para ello, he definido dos tipos distintos: `DatosProducto` (con todos los campos como `string` para gestionar las entradas de los `TextInput`) y `Producto` (con `precio` y `stock` convertidos a `number` tras validar que sean valores numéricos válidos).

En el componente `FlatList` he eliminado `ItemSeparatorComponent` para mostrar los elementos de forma continua sin separación entre filas, he utilizado el parámetro `index` dentro de `renderItem` (`index % 2 === 0`) para alternar el color de fondo entre posiciones pares e impares, y he configurado `ListHeaderComponent` con el título «Lista Productos» centrado y con mayor tamaño de fuente.

Código de la lista y validación en `src/screens/Practica16Screen.tsx`:

```tsx
const nuevoProducto: Producto = {
  id: Date.now().toString(),
  nombre: nombre,
  precio: precio,
  stock: stock,
};

setProductos(actual => [...actual, nuevoProducto]);
```

```tsx
<FlatList
  data={productos}
  keyExtractor={item => item.id}
  renderItem={({ item, index }) => (
    <View
      style={[
        styles.elemento,
        { backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#E0E0E0' },
      ]}
    >
      <Text style={styles.nombre}>{item.nombre}</Text>
      <Text>Precio: {item.precio.toFixed(2)} €</Text>
      <Text>Stock: {item.stock}</Text>
    </View>
  )}
  ListHeaderComponent={
    <Text style={styles.cabecera}>Lista Productos</Text>
  }
  ListEmptyComponent={
    <Text style={styles.vacio}>
      Todavía no hay productos registrados.
    </Text>
  }
/>
```

Resultado:

![](./capturas/practica16.png)

## Práctica 17. Tarjetas para calcular el IMC

Para mantener las prácticas anteriores sin modificaciones, he creado el componente reutilizable `src/components/CardPersona.tsx` y la pantalla contenedora `src/screens/Practica17Screen.tsx`. La pantalla mantiene únicamente un array con los identificadores únicos (`ids`) de las tarjetas generados mediante `Date.now().toString()` al pulsar el botón «+», utilizando claves estables (`keyExtractor={id => id}`) para que cada tarjeta conserve su estado interno al eliminar otra.

Cada componente `CardPersona` gestiona sus propios estados locales (`nombre`, `altura` y `peso`), valida que ambas cifras sean números finitos mayores que cero para evitar divisiones entre cero (`alturaNum > 0`) y calcula el índice de masa corporal aplicando la fórmula `peso / (altura * altura)`. Además, recibe por *props* la función `onEliminar(id)` para notificar al componente padre cuando se pulsa el botón de eliminar.

Código principal de `src/components/CardPersona.tsx`:

```tsx
const alturaNum = Number(altura.replace(',', '.'));
const pesoNum = Number(peso.replace(',', '.'));

const datosValidos =
  Number.isFinite(alturaNum) &&
  alturaNum > 0 &&
  Number.isFinite(pesoNum) &&
  pesoNum > 0;

const imc = datosValidos ? pesoNum / (alturaNum * alturaNum) : null;
```

Código de gestión de tarjetas en `src/screens/Practica17Screen.tsx`:

```tsx
function anadirTarjeta() {
  const nuevoId = Date.now().toString();
  setIds(actual => [...actual, nuevoId]);
}

function eliminarTarjeta(idAEliminar: string) {
  setIds(actual => actual.filter(id => id !== idAEliminar));
}
```

Resultado:

![](./capturas/practica17.png)

## Práctica 18. Diario de emociones

Para mantener las prácticas anteriores intactas, he creado la pantalla `src/screens/Practica18Screen.tsx` y la he enlazado en `src/app/index.tsx`. La interfaz incluye un campo de texto (`TextInput`), un botón táctil (`TouchableOpacity`) y un listado dinámico (`FlatList`) que conserva todas las entradas almacenadas en un array de estado (`entradas`).

Al pulsar el botón, se captura la fecha y hora exacta mediante `new Date().toLocaleDateString()` y `toLocaleTimeString()` (incluyendo los segundos), y se analiza el texto con `.includes()` para asignar un icono de `@expo/vector-icons` (`Ionicons`) según contenga `:-)` o `:-(`.

Código principal en `src/screens/Practica18Screen.tsx`:

```tsx
const detectarEmocion = (mensaje: string): 'feliz' | 'triste' | 'neutral' => {
  if (mensaje.includes(':-)')) return 'feliz';
  if (mensaje.includes(':-(')) return 'triste';
  return 'neutral';
};

const agregarEntrada = () => {
  const contenido = texto.trim();
  if (!contenido) return;

  const ahora = new Date();
  const fechaFormateada = `${ahora.toLocaleDateString()} ${ahora.toLocaleTimeString()}`;

  const nuevaEntrada: EntradaDiario = {
    id: Date.now().toString(),
    texto: contenido,
    fecha: fechaFormateada,
    emocion: detectarEmocion(contenido),
  };

  setEntradas((prev) => [nuevaEntrada, ...prev]);
  setTexto('');
};
```

Resultado:

![](./capturas/practica18.png)

## Práctica 19. Insertar emoticonos en el texto

Para respetar la regla del dossier de mantener `src/app/index.tsx` como índice general de prácticas sin alterar los ejercicios anteriores, he migrado la navegación del proyecto a **Expo Router** mediante `src/app/_layout.tsx` y he creado la ruta independiente `src/app/practica19.tsx` (`/practica19`), que renderiza `src/screens/Practica19Screen.tsx`.

La pantalla muestra una fila de botones táctiles (`TouchableOpacity`) con iconos de `@expo/vector-icons` (`Ionicons`) encima de un `TextInput` controlado (`value={texto}` y `onChangeText={setTexto}`). Al pulsar cualquiera de los iconos, se actualiza el estado con la función flecha `setTexto((actual) => actual + ' ' + secuencia)` para añadir la secuencia correspondiente al final del texto sin borrar lo ya escrito.

Código principal en `src/screens/Practica19Screen.tsx`:

```tsx
const EMOTICONOS: EmoticonoOpcion[] = [
  { id: 'feliz', icono: 'happy-outline', color: '#2e7d32', secuencia: ':-)' },
  { id: 'triste', icono: 'sad-outline', color: '#c62828', secuencia: ':-(' },
  { id: 'sorpresa', icono: 'alert-circle-outline', color: '#ed6c02', secuencia: ':-O' },
  { id: 'guino', icono: 'eye-outline', color: '#0288d1', secuencia: ';-)' },
];

const insertarEmoticono = (secuencia: string) => {
  setTexto((actual) => actual + ' ' + secuencia);
};
```

Además, he dejado configurada la estructura base de **Stack Navigation** en `src/app/stack/p20/` (`_layout.tsx`, `index.tsx` con `<Link href="/stack/p20/detalle">` y `detalle.tsx` con `router.back()`) lista para las prácticas de navegación.

Resultado:

![](./capturas/practica19.png)


## Práctica 20. Primer Stack

Para mantener `src/app/index.tsx` únicamente como índice general de prácticas, he organizado este ejercicio en la ruta independiente `src/app/stack/p20/` enlazada mediante `<Link href="/stack/p20">`.

La carpeta contiene su propio navegador de pila (`_layout.tsx` con `Stack` de `expo-router`), que muestra la cabecera superior con el título configurado en `options={{ title: '...' }}` y permite desplazarse entre `index.tsx` (`HomeScreen`) y `detalle.tsx` utilizando `router.push('/stack/p20/detalle')` para avanzar y `router.back()` (o el botón nativo de la cabecera) para regresar.

Código principal de navegación en `src/app/stack/p20/_layout.tsx` y `index.tsx`:

```tsx
export default function P20Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Inicio (HomeScreen)' }} />
      <Stack.Screen name="detalle" options={{ title: 'Segunda Pantalla' }} />
    </Stack>
  );
}
```

```tsx
<TouchableOpacity onPress={() => router.push('/stack/p20/detalle')}>
  <Text>Ir a la segunda pantalla</Text>
</TouchableOpacity>
```

Resultado:

![](./capturas/practica20-inicio.png)

![](./capturas/practica20-segunda.png)

## Práctica 21. Stack con tres pantallas

Para conservar la Práctica 20 intacta y mantener `src/app/index.tsx` como índice general, he creado la carpeta `src/app/stack/p21/` con su propio navegador `Stack` (`_layout.tsx`) y tres pantallas: `index.tsx`, `segunda.tsx` y `tercera.tsx`.

Desde la primera pantalla se puede navegar hacia la segunda o directamente hacia la tercera enviando un parámetro mediante `router.push({ pathname: '/stack/p21/tercera', params: { userName } })`. En la pantalla de destino se recupera el valor con `useLocalSearchParams<{ userName?: string }>()` y se muestra un saludo personalizado, permitiendo volver atrás tanto desde el botón en pantalla (`router.back()`) como desde la flecha de la cabecera o el botón físico de Android.

Código principal de envío y recepción de parámetros en `src/app/stack/p21/`:

```tsx
// Envío desde index.tsx
router.push({
  pathname: '/stack/p21/tercera',
  params: { userName: nombre.trim() || 'invitado' },
});
```

```tsx
// Recepción en tercera.tsx
const { userName } = useLocalSearchParams<{ userName?: string }>();
// <Text>Hola, {userName ?? 'invitado'}</Text>
```

Resultado:

![](./capturas/practica21-inicio.png)

![](./capturas/practica21-segunda.png)

![](./capturas/practica21-tercera.png)

## Práctica 22. Personalizar la cabecera y Context

En esta práctica he creado un navegador `Stack` anidado de dos pantallas dentro de `src/app/stack/p22/` con su cabecera personalizada y un proveedor de contexto (`TareasContext`) definido en el propio `_layout.tsx` para compartir una lista de tareas entre ambas pantallas sin pasar propiedades manualmente.

### Resultado

He logrado personalizar la cabecera de un `Stack` independiente dentro del proyecto y compartir el estado de una lista de tareas entre dos pantallas mediante `Context`, verificando que los gestos de navegación de Android mantienen su funcionamiento habitual.

Añado 2 tareas:
![](./capturas/practica22-segunda.png)

![](./capturas/practica22-primera.png)

## Práctica 23. Lista de tareas

En esta práctica he construido una aplicación de gestión de tareas dividida en dos pantallas dentro de `src/app/stack/p23/` (implementadas en `src/screens/`): un listado principal con `FlatList` y una pantalla de creación/edición. Mediante un proveedor de contexto (`TodoContext`) definido en `src/context/`, se comparten el estado y las operaciones CRUD (añadir, marcar como completada con texto tachado, editar y eliminar) sin perder los datos al navegar entre vistas.

### Resultado

He logrado gestionar de forma centralizada una lista de tareas con identificadores únicos mediante `Context`, sincronizando en tiempo real los cambios realizados en la pantalla de edición con el listado principal y manteniendo el historial de navegación en `Stack`.

Listado de tareas y pantalla de edición:
![](./capturas/practica23-primera.png)

![](./capturas/practica23-segunda.png)

---

## Práctica 26. Aplicación de mascotas

En esta práctica he desarrollado una aplicación de catálogo de mascotas organizada mediante un menú lateral (`Drawer`) en `src/app/drawer/p26/` con cabecera personalizada y rutas dinámicas (`id.tsx`) para evitar duplicar pantallas de detalle. La interfaz aprovecha los componentes reutilizables `MascotaCard` y `MascotaDetalle` definidos en `src/components/` junto con los datos estructurados en `src/constants/mascotas.ts`.

### Resultado

He conseguido implementar una navegación fluida con `Drawer` para filtrar categorías de mascotas y navegar dinámicamente a la ficha individual de cada animal pasando su identificador por parámetros de ruta, manteniendo la práctica accesible desde el índice general.

Menú lateral, listado y ficha de detalle:

![](./capturas/practica26.png)

## Práctica 27. Tabs combinadas con Stack

En esta práctica he implementado una combinación de navegación mediante pestañas (Tabs) y navegación Stack utilizando Expo Router. El objetivo es poder cambiar entre diferentes secciones de la aplicación y, desde una de ellas, acceder a una pantalla de detalle y volver sin perder la navegación de las pestañas.

Para organizar el ejercicio he creado una carpeta propia dentro de `src/app/tabs/p27/`, manteniendo separadas las configuraciones de navegación y las pantallas de cada sección.

### Navegación mediante Tabs y Stack

He configurado dos pestañas principales:

- **Pokémon:** contiene la sección donde se consultan y muestran los Pokémon.
- **Perfil:** muestra una pantalla con información de perfil.

Dentro de la pestaña Pokémon he implementado una navegación Stack con dos pantallas:

- **Lista de Pokémon:** muestra los Pokémon obtenidos desde la API.
- **Detalle del Pokémon:** muestra información del Pokémon seleccionado.

De esta manera, puedo entrar en el detalle de un Pokémon y volver a la lista sin perder la estructura de navegación.

### Resultado

![](./capturas/practica27-inicio.png)

![](./capturas/practica27-pokemon.png)



## Práctica 28. Aplicación Pokémon y permisos de ubicación

En esta práctica he desarrollado una aplicación que utiliza la API de PokéAPI para mostrar información de diferentes Pokémon. También trabajaré con los permisos de ubicación mediante Expo Location.

He creado una pantalla principal con un listado de Pokémon que muestra sus imágenes y nombres. Para ello he utilizado `FlatList` y un componente reutilizable llamado `PokemonCard`.

Al seleccionar un Pokémon se accede a una pantalla de detalle donde se muestra su imagen, nombre, número, altura, peso y tipos.

Las peticiones a la API se realizan mediante `fetch`, utilizando funciones separadas en `src/api/pokemon.ts`.

También he implementado estados de carga y mensajes de error para controlar los problemas de conexión.

### Resultado

![](./capturas/practica28-inicio.png)

![](./capturas/practica28-pokemon.png)


## Práctica 29. Localización del dispositivo

En esta práctica he desarrollado una pantalla para solicitar permisos de ubicación y obtener las coordenadas actuales del dispositivo utilizando Expo Location.

He implementado dos botones: uno para solicitar el permiso de ubicación y otro para obtener la posición actual. Cuando se concede el permiso, se muestran la latitud y la longitud en pantalla.

También he añadido mensajes para informar al usuario si rechaza el permiso o si se produce algún error al obtener la ubicación.

Por último, he comprobado el funcionamiento utilizando una ubicación simulada desde Android Studio.

### Resultado

![](./capturas/practica29-inicio.png)

![](./capturas/practica29-permiso.png)

![](./capturas/practica29-ubicacion.png)


## Práctica 30. Historial de ubicaciones

En esta práctica he ampliado la funcionalidad de localización de la práctica 29, incorporando el almacenamiento persistente de las posiciones mediante AsyncStorage.

He implementado un botón para obtener la ubicación actual del dispositivo, solicitando el permiso cuando sea necesario. Cada posición guarda la latitud, la longitud y la fecha mediante un timestamp.

También he añadido un botón **Historial**, que recupera todas las ubicaciones almacenadas y las muestra en pantalla. Para ello utilizo `getItem`, `JSON.parse` y `setItem`, añadiendo cada nueva posición al historial existente sin eliminar las anteriores.

Por último, he comprobado que se pueden guardar varias ubicaciones simuladas desde Android Studio y que permanecen almacenadas al cerrar y volver a abrir la aplicación.

### Resultado

![](./capturas/practica30.png)

## Práctica 31. Contenido web y noticias

En esta práctica he desarrollado una pantalla que permite visualizar contenido web y consultar noticias mediante una fuente RSS.

He utilizado `react-native-webview` para cargar páginas web directamente dentro de la aplicación. También he instalado `fast-xml-parser` para transformar el contenido XML de la fuente RSS en objetos JavaScript.

He creado el archivo `src/api/noticias.ts`, donde realizo la petición a la fuente RSS de BBC Mundo mediante `fetch` y obtengo los títulos y enlaces de las noticias.

En `Practica31Screen.tsx` he implementado una lista de noticias utilizando `FlatList`. Al seleccionar una noticia, se abre su página mediante `WebView`. También he añadido un botón para cargar la página principal de BBC Mundo y volver a la lista de noticias.

### Resultado

![](./capturas/practica31-inicio.png)

![](./capturas/practica31-noticia.png)

## Práctica 32. Guardar personas

En esta práctica he desarrollado un formulario para dar de alta personas y almacenar sus datos en una base de datos SQLite local.

He creado el archivo `src/api/personas.ts`, donde configuro la conexión con la base de datos `personas.db` y preparo la tabla `personas` mediante `CREATE TABLE IF NOT EXISTS`. De esta forma, evito que se creen tablas duplicadas cada vez que entro en la pantalla.

En `Practica32Screen.tsx` he implementado un formulario con tres campos: nombre, apellidos y edad. También he añadido comprobaciones para evitar guardar campos vacíos o edades no válidas.

Para almacenar los registros he utilizado `runAsync`, pasando los valores mediante parámetros para insertarlos en la tabla. Cuando una persona se guarda correctamente, aparece un mensaje de confirmación y se limpian los campos del formulario.

### Resultado

![](./capturas/practica32-inicio.png)

![](./capturas/practica32-guardar-persona.png)

## Práctica 33. Recuperar personas

En esta práctica he ampliado la aplicación de la práctica 32 para recuperar y mostrar las personas almacenadas en la base de datos SQLite.

He añadido la función `obtenerPersonas()` en `src/api/personas.ts`, utilizando `getAllAsync` para recuperar todos los registros de la tabla `personas`.

En `Practica33Screen.tsx` he creado un listado mediante `FlatList`, donde muestro el nombre, los apellidos y la edad de cada persona. También he añadido un mensaje para indicar cuándo todavía no hay registros guardados.

Para actualizar automáticamente el listado he utilizado `useFocusEffect`, que vuelve a consultar la base de datos cada vez que entro en la pantalla. De esta manera, cuando guardo una nueva persona desde la práctica 32 y regreso a la práctica 33, aparece automáticamente en el listado.

Ambas prácticas siguen utilizando la misma base de datos `personas.db` y son accesibles desde el menú principal.

### Resultado

![](./capturas/practica33.png)


## Práctica 34. Tienda de productos

En esta práctica he desarrollado una aplicación de tienda utilizando SQLite para almacenar productos y Expo Router para organizar la navegación mediante pestañas.

He creado dos pestañas principales: **Añadir producto**, donde puedo introducir el nombre, el precio, el stock y seleccionar si el producto está retirado mediante un interruptor; y **Consultar productos**, donde puedo recuperar y mostrar los productos guardados.

He creado el archivo `src/api/productos.ts`, donde configuro la base de datos `tienda.db` y la tabla `productos`. También he implementado las funciones necesarias para guardar y recuperar los registros mediante `runAsync` y `getAllAsync`.

En la pestaña de consulta he añadido filtros para buscar productos por una parte de su nombre y establecer un precio mínimo y máximo. También he incorporado un interruptor para ordenar los resultados alfabéticamente por nombre.

Por último, he organizado las pantallas en `src/screens/tienda/` y he configurado las pestañas dentro de `src/app/practica34/`, manteniendo separadas las dos funcionalidades de la aplicación.

### Resultado

![](./capturas/practica34-guardar-producto.png)

![](./capturas/practica34-consultar-producto.png)

## Práctica 35. Crear categorías

En esta práctica he ampliado la tienda de la práctica 34 añadiendo una funcionalidad para registrar y consultar categorías mediante SQLite.

He creado el archivo `src/api/categorias.ts`, donde utilizo la misma base de datos `tienda.db` y preparo una nueva tabla llamada `categorias`. También he implementado las funciones `guardarCategoria()` y `obtenerCategorias()` para insertar y recuperar los registros.

He creado dos pantallas: **Añadir categoría**, donde puedo introducir el nombre de una categoría y guardarla, y **Consultar categorías**, donde recupero y muestro las categorías almacenadas mediante `FlatList`.

Por último, he añadido dos pestañas utilizando Expo Router, manteniendo separadas las funcionalidades de registro y consulta. Las categorías se almacenan en una tabla independiente, por lo que se conservan los productos de la práctica anterior.

### Resultado

![](./capturas/practica35-guardar-categorias.png)

![](./capturas/practica35-consultar-categorias.png)


## Práctica 36. Asignar categorías a productos

En esta práctica he ampliado la tienda de las prácticas anteriores para permitir asignar categorías a los productos mediante SQLite.

He modificado el archivo `src/api/productos.ts` para añadir el campo `categoria_id` a la tabla `productos`, estableciendo una relación con la tabla `categorias`. También he adaptado la función `guardarProducto()` para almacenar el identificador de la categoría seleccionada.

En el formulario de **Añadir producto** he incorporado un selector utilizando el componente `Picker`, que carga las categorías existentes desde la base de datos. De esta forma, puedo seleccionar una categoría al registrar cada producto.

También he modificado la consulta de productos para utilizar `LEFT JOIN` y recuperar el nombre de la categoría asociada. Así puedo mostrar la categoría correspondiente al consultar los productos.

Por último, he ampliado la pantalla **Consultar categorías** para mostrar los productos asociados a cada categoría. Para ello, he creado la función `obtenerCategoriasConProductos()`, que utiliza una consulta SQL con `LEFT JOIN` para relacionar ambas tablas y mostrar también las categorías que todavía no tienen productos.

### Resultado

![](./capturas/practica36-guardar-producto.png)

![](./capturas/practica36-consultar-categoria.png)

## Práctica 37. Mostrar las categorías

En esta práctica he añadido una nueva pestaña llamada **Mostrar categorías** dentro de la práctica 35, manteniendo las pestañas anteriores de añadir y consultar categorías.

He creado la pantalla `src/screens/tienda/MostrarCategoriasScreen.tsx`, donde recupero las categorías junto con sus productos asociados utilizando la función `obtenerCategoriasConProductos()` del archivo `src/api/categorias.ts`.

Para mostrar la información he utilizado un componente `FlatList`, que permite recorrer y presentar todas las categorías recuperadas de SQLite. Debajo de cada categoría muestro los datos de sus productos relacionados.

También he utilizado `JSON.stringify()` para representar temporalmente los datos de cada producto, incluyendo su identificador, nombre y precio, tal como propone el enunciado.

Por último, he comprobado que las categorías con productos muestran su información y que las categorías sin productos también aparecen, mostrando valores `null` en los datos del producto.

### Resultado

![](./capturas/practica37.png)

## Práctica 38. Propietarios y casas

En esta práctica he desarrollado una aplicación para gestionar propietarios y casas utilizando **React Native, Expo Router y SQLite**.

He organizado la aplicación mediante cuatro pestañas:

- **Añadir propietario:** permite introducir el nombre de una persona propietaria y guardarlo en la base de datos.
- **Añadir casa:** permite registrar una casa indicando su código (`codigo_casa`) y su dirección.
- **Asignar casas:** permite seleccionar un propietario y una casa mediante dos desplegables y guardar la relación entre ambos. También he añadido un botón para actualizar las listas cuando se registran nuevos propietarios o casas.
- **Consultar propietarios:** muestra los propietarios junto con las casas que tienen asignadas.

Para almacenar la información he creado el archivo `src/api/propietarios.ts`, donde he definido tres tablas SQLite:

- `propietarios`: almacena el identificador y el nombre de cada propietario.
- `casas`: almacena el código y la dirección de cada casa.
- `propietarios_casas`: relaciona los propietarios con sus casas mediante sus identificadores.

He utilizado una relación de muchos a muchos (N:M), ya que un propietario puede tener varias casas y una misma casa puede pertenecer a varios propietarios. Para conseguirlo, he utilizado una tabla intermedia con claves externas y una clave primaria compuesta que evita repetir asociaciones.

Para consultar los propietarios con sus casas he utilizado una consulta SQL con `LEFT JOIN`, de manera que también aparecen los propietarios que todavía no tienen ninguna casa asignada.

Finalmente, he utilizado `FlatList` para recorrer y mostrar los resultados y `JSON.stringify()` para representar la información de cada casa.

### Resultado

![](./capturas/practica38-propietario.png)

![](./capturas/practica38-añadir-casa.png)

![](./capturas/practica38-asignar-casa.png)

![](./capturas/practica38-consultar-propietarios.png)

## Práctica 39. Eliminar asociaciones y transacciones

En esta práctica he ampliado la aplicación de propietarios y casas de la práctica anterior.

He añadido una pestaña para eliminar asociaciones entre propietarios y casas. Para ello, introduzco el identificador del propietario y el código de la casa. Al pulsar el botón, se elimina únicamente la fila correspondiente de la tabla `propietarios_casas`, sin borrar los datos del propietario ni de la casa.

También he añadido una pestaña de transacciones que permite guardar dos casas a la vez. Para ello, he utilizado `withExclusiveTransactionAsync()` de Expo SQLite, agrupando las dos inserciones dentro de una misma transacción.

Si las dos casas se guardan correctamente, aparece un mensaje de confirmación. Si alguna inserción falla, por ejemplo porque el código de una casa ya existe, se revierten todas las operaciones.

He comprobado ambos casos:
- La eliminación de una asociación no afecta a las entidades principales ni a las demás asociaciones.

![](./capturas/practica39.png)

![](./capturas/practica39-eliminacion.png)

- Cuando una de las casas tiene un código repetido, la transacción falla y tampoco se guarda la primera casa.

![](./capturas/practica39-transaccion.png)

![](./capturas/practica39-error-transaccion.png)
