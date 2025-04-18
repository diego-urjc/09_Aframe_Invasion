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


  
  
