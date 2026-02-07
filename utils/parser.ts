
import { TreeNode } from '../types';

/**
 * ANALIZADOR DE PROFUNDIDAD SGO
 * Garantiza que la estructura de ramas sea fiel a la sangría original.
 */
export const parseHierarchy = (text: string): TreeNode[] => {
  const lines = text.split('\n').filter(l => l.trim().length > 0);
  if (lines.length === 0) return [];

  const rootNodes: TreeNode[] = [];
  const stack: { node: TreeNode; level: number }[] = [];

  lines.forEach((line, index) => {
    // Calculamos el nivel basado en bloques de 4 espacios
    const leadingSpaces = line.search(/\S/);
    const content = line.trim();
    
    let level: number;
    if (index === 0) {
      level = 0; // Siempre Raíz
    } else {
      // Normalización de niveles: 4 espacios = 1 nivel de profundidad
      level = Math.max(1, Math.floor(leadingSpaces / 4));
    }

    const cleanLabel = content
      .replace(/^[*\-•│├──└──\s—]+/, '') 
      .trim();

    if (!cleanLabel) return;

    const node: TreeNode = {
      id: `node-${index}-${Math.random().toString(36).substr(2, 4)}`,
      label: cleanLabel,
      children: [],
      level
    };

    while (stack.length > 0 && stack[stack.length - 1].level >= level) {
      stack.pop();
    }

    if (stack.length === 0 || level === 0) {
      rootNodes.push(node);
    } else {
      const parent = stack[stack.length - 1].node;
      parent.children.push(node);
    }

    stack.push({ node, level });
  });

  return rootNodes;
};
