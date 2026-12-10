import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { MindARThree } from 'mind-ar/dist/mindar-image-three.prod.js'

const mindarThree = new MindARThree({
  container: document.querySelector('#ar'),
  imageTargetSrc: '/targets.mind'
})
const { renderer, scene, camera } = mindarThree

scene.add(new THREE.HemisphereLight(0xffffff, 0x444444, 2))

const anchor = mindarThree.addAnchor(0)

new GLTFLoader().load('/model.glb', (gltf) => {
  gltf.scene.scale.set(0.3, 0.3, 0.3)
  anchor.group.add(gltf.scene)
})

document.querySelector('#start').addEventListener('click', async (e) => {
  e.target.remove()
  await mindarThree.start()
  renderer.setAnimationLoop(() => renderer.render(scene, camera))
})