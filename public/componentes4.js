AFRAME.registerComponent('destructor', {
    init: function () {
      this.detectedMap = new Map();
  
      this.el.addEventListener('raycaster-intersection', (event) => {
        for (const el of event.detail.els) {
          const id = el.id || el; // por si no tiene id
          if (!this.detectedMap.has(id)) {
            this.detectedMap.set(id, { el: el, time: Date.now() });
          }
        }
      });
  
      this.el.addEventListener('raycaster-intersection-cleared', (event) => {
        for (const el of event.detail.clearedEls) {
          const id = el.id || el;
          this.detectedMap.delete(id);
        }
      });
    },
  
    tick: function () {
      const now = Date.now();
      for (const [id, data] of this.detectedMap.entries()) {
        if (now - data.time > 1000) {
          console.log(`Destruyendo después de 1 segundo: ${id}`);
          if (data.el.parentNode) {
            data.el.parentNode.removeChild(data.el);
          }
          this.detectedMap.delete(id);
        }
      }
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
    
      schema: {
        timer: { type: 'number', default: 5000 },
        timer_animation: { type: 'number', default: 3000 },
         
      },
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

          const jugador = document.getElementById('jugador');
          const posicionJugador = new THREE.Vector3();
          jugador.object3D.getWorldPosition(posicionJugador);


          nuevoInvasor.setAttribute('position', `${x} ${y} ${z}`);
          nuevoInvasor.setAttribute('rotation', `${rx} ${ry} ${rz}`);
          nuevoInvasor.setAttribute('invasor', ''); 
          nuevoInvasor.setAttribute('animation', {
            property: 'position',
            to: `${posicionJugador.x} ${posicionJugador.y} ${posicionJugador.z}`, 
            dur: this.data.timer_animation,
            easing: 'linear'
          });
    
          sceneEl.appendChild(nuevoInvasor);
        }, this.data.timer);
      }
    });
    
    
    
  