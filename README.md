<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->
<!-- Author: Pedro Sordo Martínez <amurlaniakea@gmail.com> -->

# Protein-Folding-Toy

> **«Tecnósfera al servicio de la Biósfera.» — «La Paz Es El Camino.»**  
> **MagoPredator** (España) · Autor: **Pedro Sordo Martínez** (`amurlaniakea@gmail.com`) · Licencia: **AGPL-3.0-or-later**

[Español](#español) · [English](#english) · [Français](#français)

**Live Demo:** https://amurlaniakea.github.io/Protein-Folding-Toy/

---

## Español

### ¿Qué es `Protein-Folding-Toy`?
Laboratorio visual e interactivo sin dependencias externas (HTML5 + CSS3 + JavaScript vanilla) diseñado para docencia. Simula una cadena lineal simplificada de aminoácidos en 2D (**H** hidrofóbico, **P** polar/hidrofílico, **+** cargado positivamente, **-** cargado negativamente) que el usuario puede arrastrar y soltar en tiempo real. Al soltarla, el sistema busca un mínimo de energía mediante fuerzas de enlace de cadena, repulsión de volumen excluido, interacción electrostática (tipo Coulomb amortiguado) y efecto hidrofóbico frente al disolvente acuoso circundante.

> **Enfoque didáctico:** Este juguete educativo **no compite con AlphaFold** ni pretende resolver predicción estructural atómica de alta resolución. Su propósito es hacer visibles y manipulables las fuerzas físicas y termodinámicas básicas (efecto hidrofóbico, repulsión estérica y atracción/repulsión electrostática) que impulsan el plegamiento hacia estructuras compactas.

### Fundamentos científicos y referencias verificables
* **Modelo HP y plegamiento hidrofóbico:** Dill, K. A. (1985). *Theory for the folding and stability of globular proteins*. Biochemistry, 24(6), 1501–1509.
* **Panorama de principios físicos del plegamiento:** Dill, K. A., & MacCallum, J. L. (2012). *The protein-folding problem, 50 years on*. Science, 338(6110), 1042–1046.
* **Predicción estructural basada en IA (contexto comparativo):** Jumper, J., et al. (2021). *Highly accurate protein structure prediction with AlphaFold*. Nature, 596(7873), 583–589.

### Características visuales y técnicas
* **Tema oscuro de alta fidelidad por defecto** con tipografía monospace y soporte de modo claro (`data-theme="dark" | "light"`).
* **Lienzo 2D con geodésicas de brillo neón (`shadowBlur`)** y malla de referencia termodinámica.
* **Selector de idioma en vivo:** Español (`ES`), Inglés (`EN`) y Francés (`FR`).
* **Cero dependencias externas** y despliegue automático en **GitHub Pages**.

---

## English

### What is `Protein-Folding-Toy`?
A zero-dependency interactive visual teaching lab (HTML5 + CSS3 + vanilla JavaScript) simulating a simplified 2D amino-acid chain (**H** hydrophobic, **P** polar/hydrophilic, **+** positively charged, **-** negatively charged) that learners can drag and release in real time. Once released, the chain relaxes toward lower potential energy under backbone spring constraints, excluded-volume repulsion, damped electrostatic interactions, and solvent-driven hydrophobic affinity.

> **Didactic scope:** This educational toy **does not compete with AlphaFold** and does not aim for atomic-level structure prediction. It makes fundamental thermodynamic and physical forces (hydrophobic effect, steric repulsion, and electrostatic attraction/repulsion) tangible and interactive.

### Scientific background & verifiable references
* **HP lattice/toy model & hydrophobic core:** Dill, K. A. (1985). *Theory for the folding and stability of globular proteins*. Biochemistry, 24(6), 1501–1509.
* **Physical principles of protein folding:** Dill, K. A., & MacCallum, J. L. (2012). *The protein-folding problem, 50 years on*. Science, 338(6110), 1042–1046.
* **Deep-learning structure prediction (comparative context):** Jumper, J., et al. (2021). *Highly accurate protein structure prediction with AlphaFold*. Nature, 596(7873), 583–589.

---

## Français

### Qu'est-ce que `Protein-Folding-Toy` ?
Un laboratoire pédagogique visuel et interactif sans dépendance externe (HTML5 + CSS3 + JavaScript natif) simulant une chaîne simplifiée d'acides aminés en 2D (**H** hydrophobe, **P** polaire/hydrophile, **+** chargé positivement, **-** chargé négativement) que l'utilisateur peut faire glisser et relâcher en temps réel. Une fois relâchée, la chaîne évolue vers un minimum d'énergie potentielle sous l'effet des liaisons de chaîne, de la répulsion stérique, des interactions électrostatiques et de l'affinité avec le solvant aqueux.

> **Objectif pédagogique :** Cet outil éducatif **ne concurrence pas AlphaFold** et ne vise pas la prédiction atomique haute résolution. Il rend visibles les forces thermodynamiques fondamentales (effet hydrophobe, répulsion de volume exclu et interactions électrostatiques) qui favorisent le repliement.

### Références scientifiques vérifiables
* **Modèle HP et cœur hydrophobe :** Dill, K. A. (1985). *Theory for the folding and stability of globular proteins*. Biochemistry, 24(6), 1501–1509.
* **Principes physiques du repliement :** Dill, K. A., & MacCallum, J. L. (2012). *The protein-folding problem, 50 years on*. Science, 338(6110), 1042–1046.
* **Prédiction par apprentissage profond (contexte comparatif) :** Jumper, J., et al. (2021). *Highly accurate protein structure prediction with AlphaFold*. Nature, 596(7873), 583–589.

---

## Pruebas y uso local / Tests & Local Usage

```bash
node --test tests/*.test.js
python3 -m http.server 8000
```

Repositorio / Repository: `https://github.com/amurlaniakea/Protein-Folding-Toy`
