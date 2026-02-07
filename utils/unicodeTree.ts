
import { TreeNode } from '../types';

/**
 * GENERADOR VISUAL VENEZUELA INTE-ESTRATÉGICA SGO
 */
export const generateUnicodeTree = (nodes: TreeNode[], prefix = "", depth = 0): string => {
  let result = "";
  const MAX_WIDTH = 60; 

  for (let i = 0; i < nodes.length; i++) {
    const node = nodes[i];
    const isLast = i === nodes.length - 1;

    let label = node.label.trim()
      .replace(/[#*]/g, '')
      .replace(/\s+/g, ' ');
    
    if (label.length > MAX_WIDTH) {
      label = label.substring(0, MAX_WIDTH - 3) + "...";
    }

    if (depth === 0) {
      // NODO RAÍZ (Header de la Nación)
      result += "● " + label.toUpperCase() + "\n";
      if (node.children.length > 0) {
        result += "│\n"; 
        result += generateUnicodeTree(node.children, "", depth + 1);
      }
    } else {
      // RAMAS ESTRATÉGICAS
      const marker = isLast ? "└── " : "├── ";
      result += prefix + marker + label.toUpperCase() + "\n";

      if (node.children.length > 0) {
        const childPrefix = prefix + (isLast ? "    " : "│   ");
        result += generateUnicodeTree(node.children, childPrefix, depth + 1);
      }

      if (!isLast && depth === 1) {
        result += prefix + "│\n";
      }
    }
  }

  return result;
};
