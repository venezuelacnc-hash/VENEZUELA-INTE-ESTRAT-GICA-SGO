
import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { TreeNode } from '../types';

interface TreeVisualizerProps {
  data: TreeNode[];
}

const TreeVisualizer: React.FC<TreeVisualizerProps> = ({ data }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current || data.length === 0) return;

    const width = 800;
    const height = 1200;
    const margin = { top: 20, right: 120, bottom: 20, left: 120 };

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const g = svg.append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    // Transform raw nodes into a single root for D3
    const rootData = { label: "RAÍZ", children: data };
    const root = d3.hierarchy(rootData);
    const treeLayout = d3.tree().size([height - margin.top - margin.bottom, width - margin.left - margin.right]);

    treeLayout(root);

    // Links
    g.selectAll(".link")
      .data(root.links())
      .enter().append("path")
      .attr("class", "link")
      .attr("fill", "none")
      .attr("stroke", "#3b82f6")
      .attr("stroke-width", 1.5)
      .attr("d", d3.linkHorizontal<any, any>()
        .x(d => d.y)
        .y(d => d.x));

    // Nodes
    const node = g.selectAll(".node")
      .data(root.descendants())
      .enter().append("g")
      .attr("class", d => "node" + (d.children ? " node--internal" : " node--leaf"))
      .attr("transform", d => `translate(${d.y},${d.x})`);

    node.append("circle")
      .attr("r", 4)
      .attr("fill", d => d.depth === 0 ? "none" : "#3b82f6");

    node.append("text")
      .attr("dy", ".35em")
      .attr("x", d => d.children ? -10 : 10)
      .attr("text-anchor", d => d.children ? "end" : "start")
      .attr("class", "font-mono text-[10px]")
      .attr("fill", "#fff")
      .text(d => d.data.label as string);

  }, [data]);

  return (
    <div className="w-full h-full bg-black flex justify-center items-start overflow-auto p-8 border border-zinc-800 rounded-lg">
      <svg 
        ref={svgRef} 
        width="100%" 
        height="1200" 
        viewBox="0 0 1000 1200" 
        className="max-w-full"
      />
    </div>
  );
};

export default TreeVisualizer;
