---
title: "TomaNote 0.5.9: Tus notas, por fin naturales en el móvil"
description: "TomaNote 0.5.9 mejora la experiencia móvil con una nueva vista de lista, búsqueda superior y un editor a pantalla completa. Tus notas, más cómodas y siempre a tu alcance."
publishDate: "2026-11-30"
author: "camiicode"
tags: ["novedades", "móvil", "diseño-adaptable", "diario-de-desarrollo", "productividad"]
featured: true
draft: false
ogImage: "/images/blog/v059-natural-on-mobile/hero.webp"
i18nSlug: v059-natural-on-mobile
---

<br/>

<div style="margin: auto;">
    <img src="/images/blog/v059-natural-on-mobile/hero.webp" alt="v059-natural-on-mobile-01">    
</div>

<br/>

# TomaNote 0.5.9: Tus notas, por fin naturales en el móvil

Durante mucho tiempo, TomaNote fue una aplicación pensada principalmente para utilizarse desde un ordenador. Podías abrirla en tu teléfono, consultar tus notas e incluso escribir en ellas, pero había algo que no terminaba de encajar: la experiencia no se sentía tan cómoda como debería.

Y tiene sentido. Una pantalla de escritorio y una pantalla de teléfono son dos mundos diferentes. Lo que funciona perfectamente con un ratón y un monitor grande no necesariamente funciona igual cuando tienes unos pocos centímetros de pantalla y solamente tus dedos para interactuar.

Por eso, con la versión **0.5.9 decidimos cambiar nuestra forma de abordar la experiencia móvil**.

No queríamos simplemente hacer que TomaNote cupiera en una pantalla pequeña. Queríamos que utilizarla desde el teléfono se sintiera natural.

El resultado es una nueva forma de explorar tus notas, una búsqueda más accesible y un espacio de escritura que aprovecha mucho mejor cada centímetro de pantalla.

Vamos a conocer los cambios.

## Tus notas, ahora en una lista más cómoda

Hasta ahora, TomaNote utilizaba un sistema de pestañas para organizar las notas. Es una forma práctica de trabajar desde un ordenador: puedes mantener varias notas abiertas y cambiar entre ellas rápidamente.

Sin embargo, en un teléfono, esas mismas pestañas terminaban ocupando demasiado espacio. Cuando tenías varias notas, encontrar una en particular podía convertirse en una pequeña aventura de desplazamientos horizontales.

En la versión 0.5.9 cambiamos esa experiencia.

Ahora, cuando utilizas TomaNote desde una pantalla pequeña, tus notas se presentan en una **lista vertical**, con títulos completos y espacios más cómodos para tocar.

Ya no necesitas deslizarte de un lado a otro para encontrar una nota. Simplemente recorres la lista y seleccionas la que necesitas.

También prestamos especial atención a las notas fijadas. En lugar de convertirlas en pequeños iconos que podrían pasar desapercibidos, ahora conservan sus títulos completos y aparecen destacadas en una sección independiente.

Así puedes reconocerlas rápidamente sin perder de vista su contenido.

<br/>

<div style="width: 100%;">
    <img style="margin: auto;" src="/images/blog/v059-natural-on-mobile/v059-natural-on-mobile-01.webp" alt="v059-natural-on-mobile-01">    
</div>

<br/>

## Encontrar una nota debería ser cuestión de segundos

Seamos sinceros: cuando acumulamos muchas notas, desplazarnos por todas ellas para encontrar una en particular no es precisamente la mejor experiencia.

Por eso, otro de los cambios de esta versión fue acercar la búsqueda al lugar donde realmente la necesitas.

En dispositivos móviles encontrarás una **barra de búsqueda en la parte superior de la lista**.

- Puedes escribir una palabra, una frase o parte del título de una nota y TomaNote irá mostrando los resultados que coincidan con tu búsqueda.
- No importa si recuerdas el nombre exacto. También puedes encontrar notas buscando palabras que aparecen en su contenido.
- ¿Encontraste lo que buscabas? Pulsa Enter para abrir la coincidencia más relevante y continuar escribiendo.

Además, quisimos cuidar algo importante: buscar no debería alterar tus notas ni hacer que pierdas tu lugar en la aplicación. Los resultados se muestran sin reconstruir la lista ni modificar el contenido original.

Y si vuelves a utilizar TomaNote desde tu ordenador, la experiencia de escritorio permanece intacta. Los cambios de búsqueda y presentación móvil no interfieren con ella.

<br/>

<div style="width: 100%;">
    <img style="margin: auto;" src="/images/blog/v059-natural-on-mobile/v059-natural-on-mobile-02.webp" alt="v059-natural-on-mobile-01">    
</div>

<br/>

## Un espacio para escribir sin distracciones

Encontrar una nota es solamente una parte de la experiencia. La otra, naturalmente, es poder escribir en ella.

En versiones anteriores, el espacio disponible para editar desde un teléfono estaba condicionado por los diferentes elementos de la interfaz. Entre las barras laterales, los controles y la navegación, el área de escritura podía sentirse demasiado limitada.

En la versión 0.5.9 decidimos darle al editor el espacio que merece.

Ahora, cuando abres una nota desde tu teléfono, **el editor ocupa prácticamente toda la pantalla**.

La lista queda temporalmente detrás y el contenido de tu nota pasa a ser el protagonista.

También incorporamos un botón para regresar a la lista, ubicado en la esquina superior izquierda.

Su funcionamiento es sencillo: cuando terminas de escribir, lo pulsas y TomaNote guarda los cambios antes de regresar a la lista de notas.

Y hay un pequeño detalle que hace toda la diferencia: al regresar, conservas tu búsqueda y la posición en la que estabas recorriendo tus notas.

No necesitas empezar de nuevo, ni recargar la aplicación, ni buscar otra vez dónde te habías quedado.

Es una interacción sencilla, pero precisamente ese tipo de detalles son los que hacen que una aplicación se sienta cómoda de utilizar.

<br/>

<div style="width: 100%;">
    <img style="margin: auto;" src="/images/blog/v059-natural-on-mobile/v059-natural-on-mobile-03.webp" alt="v059-natural-on-mobile-01">    
</div>

<br/>

## La sencillez también requiere mucho trabajo

Hay algo curioso en el desarrollo de software: cuanto más sencilla queremos que sea una experiencia para quien utiliza una aplicación, más atención debemos prestar a todo lo que sucede detrás de ella.

En TomaNote tenemos una particularidad importante: **tus notas se guardan localmente en tu navegador**. No dependemos de un servidor para almacenar tu información ni necesitamos una conexión permanente para que puedas trabajar.

Eso significa que debemos prestar especial atención a cómo se guardan los cambios, cómo se comporta el editor y cómo responde la aplicación ante diferentes situaciones.

<br/>

<div style="width: 100%;">
    <img style="margin: auto;" src="/images/blog/v059-natural-on-mobile/v059-natural-on-mobile-04.webp" alt="v059-natural-on-mobile-01">    
</div>

<br/>

Por eso, durante el desarrollo de la versión 0.5.9 reforzamos nuestro proceso de pruebas automatizadas.

Estos fueron los resultados:

- **813 pruebas unitarias:** para comprobar que las diferentes partes de la aplicación funcionan correctamente.
- **181 pruebas de extremo a extremo (E2E):** para comprobar que las funcionalidades también funcionan cuando se utilizan como lo haría una persona real.

En total, **994 pruebas automatizadas**.

Una de las comprobaciones más importantes reproduce una situación cotidiana: abrir TomaNote desde un teléfono, crear una nota, escribir contenido, regresar a la lista y verificar que la información continúa guardada.

Porque una interfaz bonita no sirve de mucho si tus notas desaparecen cuando intentas volver a ellas.

No significa que una aplicación esté libre de errores para siempre, pero sí que trabajamos para detectar problemas antes de que lleguen a quienes utilizan TomaNote.

## Una aplicación que sigue siendo tuya

Mejorar la experiencia móvil no significa cambiar aquello que hace especial a TomaNote.

Desde el principio hemos querido mantener una idea bastante sencilla: tomar notas no debería obligarte a crear una cuenta, contratar una suscripción o depender de servicios externos.

Por eso, TomaNote sigue siendo una aplicación **local-first**.

¿Qué significa esto en la práctica?

Tus notas se almacenan directamente en el navegador, utilizando almacenamiento local. No necesitas crear una cuenta, no dependes de una sincronización en la nube y tu información no se envía a un servidor de TomaNote.

Además, TomaNote es una aplicación web progresiva (PWA). Puedes instalarla desde tu navegador y acceder a ella desde la pantalla de inicio de tu dispositivo, con una experiencia similar a la de una aplicación convencional.

Y sí, puedes seguir utilizándola sin conexión después de haberla cargado correctamente.

Cuando no tienes Internet, TomaNote te informa de que estás trabajando sin conexión y mantiene su funcionamiento local. Cuando recuperas la conexión, también te lo comunica.

<br/>

<div style="width: 100%;">
    <img style="margin: auto;" src="/images/blog/v059-natural-on-mobile/v059-natural-on-mobile-05.webp" alt="v059-natural-on-mobile-01">    
</div>

<br/>

No hay cuentas que administrar, ni configuraciones complicadas para empezar.

Solamente tus notas.

Esta filosofía también influye en nuestras decisiones de diseño. No queremos añadir funcionalidades simplemente porque otras aplicaciones las tengan. Preferimos preguntarnos si realmente aportan algo a la experiencia de quienes utilizan TomaNote.

A veces, hacer una aplicación mejor no consiste en añadir más cosas, sino en conseguir que las que ya tienes funcionen mejor.

## ¿Qué viene después de la versión 0.5.9?

Aunque este lanzamiento representa un paso importante para la experiencia móvil, todavía tenemos trabajo por delante.

Nuestra siguiente parada es la **versión 0.5.10**, que contempla dos objetivos importantes:

- **Vista de cuadrícula:** queremos ofrecer otra manera de explorar y organizar visualmente tus notas, complementando la actual vista de lista.
- **Mejoras en el historial del editor:** continuaremos revisando el funcionamiento de las acciones de deshacer y rehacer para garantizar que los cambios en tus notas se comporten como esperamos.

También hemos establecido un periodo de 15 días de control de calidad (QA) para la versión 0.5.9. Durante este tiempo, nuestra prioridad será observar su comportamiento, identificar posibles problemas y corregir cualquier inconveniente antes de continuar incorporando nuevas funcionalidades.

Preferimos tomarnos el tiempo necesario para hacer las cosas bien.

## Una nueva forma de llevar tus notas contigo

Si ya utilizabas TomaNote desde tu teléfono, nos gustaría que volvieras a probarla.

Y si todavía no la conocías, esta puede ser una buena oportunidad para descubrirla.

La versión 0.5.9 representa algo más que una adaptación visual. Es un paso hacia una aplicación que queremos que puedas utilizar cómodamente, independientemente del dispositivo que tengas delante.

Porque tomar una nota debería ser algo sencillo.

Una idea que quieres recordar, una lista de compras, algo que necesitas hacer mañana o simplemente un pensamiento que no quieres perder.

No necesitas mucho más para empezar.

## Prueba TomaNote 0.5.9

TomaNote 0.5.9 ya está disponible en [tomanote.app](https://tomanote.app).

Es gratuita, de código abierto y puedes utilizarla sin crear una cuenta.

Si estás desde tu teléfono, abre TomaNote, añádela a tu pantalla de inicio y prueba la nueva vista de lista, la búsqueda y el editor a pantalla completa.

Nos encantará que la pruebes y, sobre todo, que nos cuentes cómo ha sido tu experiencia.

---

**Explora TomaNote:** [tomanote.app](https://tomanote.app)

**Conoce el proyecto y su código fuente:** [GitHub - TomaNote/TomaNote](https://github.com/Tomanote/TomaNote)
