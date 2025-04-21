AFRAME.registerComponent('destructor', {
    init: function () {
        const id = this.el.getAttribute('id');
        this.el.addEventListener('raycaster-intersection', function (event) {
            console.log(`Destructor (${id}) va a destruir`);
            for (const intersected_el of event.detail.els) {
                console.log("Destruyendo:", intersected_el);
                intersected_el.parentNode.removeChild(intersected_el);
            };
        });
    }
});
AFRAME.registerComponent('defensor', {
    init: function () {
        const id = this.el.getAttribute('id');

        this.el.setAttribute('geometry', 'primitive: sphere; radius: 0.1');
       
        this.el.setAttribute('raycaster', {
            objects: '[obb-collider]',
            far: 5,
            showLine: true,
            lineColor: 'red'
        });
        this.el.setAttribute('obb-collider', '');
        this.el.setAttribute('destructor', '');
    }
});

AFRAME.registerComponent('invasor', {
    init: function () {
      const el = this.el;
  
      el.setAttribute('geometry', 'primitive: box');
      el.setAttribute('material', 'color: blue');
      el.setAttribute('obb-collider', 'minimumColliderDimension: 0.1');

  
      el.addEventListener('obbcollisionstarted', (event) => {
  
        const target = event.detail.withEl;
  
        if (target.hasAttribute('camera')) {
          target.parentNode.removeChild(target);
          console.log("¡Cámara eliminada!");
        }
      });
    }
  });

  AFRAME.registerComponent('invasores', {
    init: function () {
      const sceneEl = this.el.sceneEl;

      const texto = document.createElement('a-entity');
          texto.setAttribute('text', {
            value: 'INVASION, THE GAME (mira alrededor, los invasores pueden llegar desde cualquier direccion)' ,
            align: 'center',
            width: 6,
            color: 'red'
          });

          texto.setAttribute('position', '0 3 -4');

          sceneEl.appendChild(texto);
  
      setInterval(() => {
        
        const nuevoInvasor = document.createElement('a-entity');
  
        // Posición y rotación aleatoria
        const x = Math.random() * 20 - 10;
        const y = Math.random() * 5 + 1;
        const z = Math.random() * 20 - 10;
        const rx = Math.random() * 360;
        const ry = Math.random() * 360;
        const rz = Math.random() * 360;
  
        nuevoInvasor.setAttribute('position', `${x} ${y} ${z}`);
        nuevoInvasor.setAttribute('rotation', `${rx} ${ry} ${rz}`);
        nuevoInvasor.setAttribute('invasor', ''); // tu componente invasor
        nuevoInvasor.setAttribute('animation', {
          property: 'position',
          to: '0 1.6 0', 
          dur: 3000,
          easing: 'linear'
        });
  
        sceneEl.appendChild(nuevoInvasor);
      }, 5000);
    }
  });
  
  
  
