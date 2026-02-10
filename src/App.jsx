import React, { useState, useRef } from 'react';
import ForceGraph2D from 'react-force-graph-2d';
import './App.css';

function App() {
  // 状态管理：当前悬停的节点
  const [hoveredNode, setHoveredNode] = useState(null);
  // 引用ForceGraph2D组件实例
  const forceGraphRef = useRef(null);
  
  // 放大函数
  const zoomIn = () => {
    if (forceGraphRef.current) {
      forceGraphRef.current.zoom(1.2);
    }
  };
  
  // 缩小函数
  const zoomOut = () => {
    if (forceGraphRef.current) {
      forceGraphRef.current.zoom(0.8);
    }
  };
  
  // 知识节点数据
  const nodes = [
    { id: 'root', label: '新能源汽车技术', group: 0 },
    { id: '1', label: '项目一 认识新能源汽车', group: 1 },
    { id: '2', label: '项目七 电动汽车制动系统维护', group: 1 },
    { id: '3', label: '项目十 电动汽车充电系统的构造与维修', group: 1 },
    { id: '4', label: '项目二 探索电动汽车的基本机构与工作原理', group: 1 },
    { id: '5', label: '新能源汽车', group: 2 },
    { id: '6', label: '新能源汽车产业', group: 2 },
    { id: '7', label: '新能源汽车定义', group: 2 },
    { id: '8', label: '新能源汽车产业起步与发展', group: 2 },
    { id: '9', label: '新能源汽车分类', group: 2 },
    { id: '10', label: '2008年-新能源汽车"元年', group: 2 },
    { id: '11', label: '北京奥运会期间示范应用', group: 2 },
    { id: '12', label: '插电式混合动力汽车', group: 2 },
    { id: '13', label: '各国新能源汽车政策', group: 2 },
    { id: '14', label: '"十城千辆"工程', group: 2 },
    { id: '15', label: '美国', group: 2 },
    { id: '16', label: '2009年启动', group: 2 },
    { id: '17', label: '试点城市', group: 2 },
    { id: '18', label: '第一批试点城市', group: 2 },
    { id: '19', label: '政策叠加效应与快速发展', group: 2 },
    { id: '20', label: '2014-2023年新能源汽车产销量趋势', group: 2 },
    { id: '21', label: '电动汽车', group: 3 },
    { id: '22', label: '混合动力电动汽车', group: 3 },
    { id: '23', label: '燃料电池电动汽车', group: 3 },
    { id: '24', label: '燃料电池电动汽车简介', group: 3 },
    { id: '25', label: '混合动力电动汽车定义', group: 3 },
    { id: '26', label: '电动汽车分类', group: 3 },
    { id: '27', label: '纯电动汽车的结构', group: 3 },
    { id: '28', label: '燃料电池电动汽车主要类型及结构介绍', group: 3 },
    { id: '29', label: '混合动力电动汽车的分类', group: 3 },
    { id: '30', label: '三大电系统', group: 3 },
    { id: '31', label: '纯燃料电池电动汽车', group: 3 },
    { id: '32', label: '按照动力系统结构形式分类', group: 3 },
    { id: '33', label: '按照动力混合程度分类', group: 3 },
    { id: '34', label: '燃料电池电动汽车的主要特点', group: 3 },
    { id: '35', label: '微度混合动力电动汽车', group: 3 },
    { id: '36', label: '燃料电池电动汽车的优点', group: 3 },
    { id: '37', label: '按照动力蓄电池能量补充方式分类', group: 3 },
    { id: '38', label: '插电式混合动力电动汽车', group: 3 },
    { id: '39', label: '电动汽车制动系统维护', group: 4 },
    { id: '40', label: '制动能量回收系统故障诊断与维修', group: 4 },
    { id: '41', label: '任务引入', group: 4 },
    { id: '42', label: '知识目标', group: 4 },
    { id: '43', label: '理论学习', group: 4 },
    { id: '44', label: '技能目标', group: 4 },
    { id: '45', label: '汽车检修基础', group: 4 },
    { id: '46', label: '电动汽车制动系统检查和日常维护', group: 4 },
    { id: '47', label: '制动能量回收系统', group: 4 },
    { id: '48', label: '素养目标', group: 4 },
    { id: '49', label: '制动能量回收系统的组成', group: 4 },
    { id: '50', label: '逻辑分析与问题解决能力', group: 4 },
    { id: '51', label: '制动能量回收系统的分类', group: 4 },
    { id: '52', label: '任务一 认识电动汽车制动系统', group: 4 },
    { id: '53', label: '按回馈制动力与摩擦制动力耦合关系划分', group: 4 },
    { id: '54', label: '制动系统的功用', group: 4 },
    { id: '55', label: '任务实施', group: 4 },
    { id: '56', label: '任务准备', group: 4 },
    { id: '57', label: '课后提升', group: 4 },
    { id: '58', label: 'AEB自动紧急制动系统测试与评估', group: 4 },
    { id: '59', label: '电动汽车充电系统', group: 5 },
    { id: '60', label: '学习目标', group: 5 },
    { id: '61', label: '任务步骤', group: 5 },
    { id: '62', label: '充电系统基础认知', group: 5 },
    { id: '63', label: '知识储备', group: 5 },
    { id: '64', label: '步骤一：安全防护与现场评估', group: 5 },
    { id: '65', label: '直流充电系统工作原理', group: 5 },
    { id: '66', label: '接口标准', group: 5 },
    { id: '67', label: '风险认知', group: 5 },
    { id: '68', label: '国际充电基础设施接口标准', group: 5 },
    { id: '69', label: '直流充电系统原理与故障诊断', group: 5 },
    { id: '70', label: '电气安全风险', group: 5 },
    { id: '71', label: '直流充电系统组成', group: 5 },
    { id: '72', label: '技术要求', group: 5 },
    { id: '73', label: '电气安全设计', group: 5 },
    { id: '74', label: '交流充电系统原理与故障诊断', group: 5 },
    { id: '75', label: '检修设备', group: 5 },
    { id: '76', label: '交流充电系统组成', group: 5 },
    { id: '77', label: '动力蓄电池的充电方法', group: 5 },
    { id: '78', label: '常用检测设备', group: 5 },
    { id: '79', label: '操作规范', group: 5 },
    { id: '80', label: '恒流充电法', group: 5 },
    { id: '81', label: '充电操作流程', group: 5 },
    { id: '82', label: '维护与管理', group: 5 },
    { id: '83', label: '定期维护计划', group: 5 },
    { id: '84', label: '任务评价', group: 5 },
    { id: '85', label: '知识掌握', group: 5 },
    { id: '86', label: '知识拓展', group: 5 },
    { id: '87', label: '课后作业', group: 5 }
  ];

  // 为根节点设置固定位置
  nodes[0].fx = 0;
  nodes[0].fy = 0;
  
  // 为一级子节点设置固定位置
  const rootRadius = 300;
  const firstLevelNodes = [nodes[1], nodes[2], nodes[3], nodes[4]];
  // 40°、120°、225°、325°
  const angles = [Math.PI*2/9, 2*Math.PI/3, 5*Math.PI/4, 65*Math.PI/36];
  firstLevelNodes.forEach((node, index) => {
    const angle = angles[index];
    node.fx = Math.cos(angle) * rootRadius;
    node.fy = Math.sin(angle) * rootRadius;
  });
  
  // 为"项目一"的子节点设置固定位置
  const projectRadius = 150; // 默认半径
  const project1Nodes = nodes.slice(5, 21); // 索引5到20的节点
  const project1Node = nodes[1]; // "项目一 认识新能源汽车"
  const project1Radius = 140;
  project1Nodes.forEach((node, index) => {
    const angle = (index / project1Nodes.length) * Math.PI * 2;
    node.fx = project1Node.fx + Math.cos(angle) * project1Radius;
    node.fy = project1Node.fy + Math.sin(angle) * project1Radius;
  });
  
  // 为"项目二"的子节点设置固定位置
  const project2Nodes = nodes.slice(21, 39); // 索引21到38的节点
  const project2Node = nodes[4]; // "项目二 探索电动汽车的基本机构与工作原理"
  project2Nodes.forEach((node, index) => {
    const angle = (index / project2Nodes.length) * Math.PI * 2;
    node.fx = project2Node.fx + Math.cos(angle) * projectRadius;
    node.fy = project2Node.fy + Math.sin(angle) * projectRadius;
  });
  
  // 为"项目七"的子节点设置固定位置
  const project7Nodes = nodes.slice(39, 59); // 索引39到58的节点
  const project7Node = nodes[2]; // "项目七 电动汽车制动系统维护"
  const project7Radius = 170;
  project7Nodes.forEach((node, index) => {
    const angle = (index / project7Nodes.length) * Math.PI * 2;
    node.fx = project7Node.fx + Math.cos(angle) * project7Radius;
    node.fy = project7Node.fy + Math.sin(angle) * project7Radius;
  });
  
  // 为"项目十"的子节点设置固定位置
  const project10Nodes = nodes.slice(59); // 索引59及以上的节点
  const project10Node = nodes[3]; // "项目十 电动汽车充电系统的构造与维修"
  const project10Radius = 220;
  project10Nodes.forEach((node, index) => {
    const angle = (index / project10Nodes.length) * Math.PI * 2;
    node.fx = project10Node.fx + Math.cos(angle) * project10Radius;
    node.fy = project10Node.fy + Math.sin(angle) * project10Radius;
  });

  // 节点连接关系
  const links = [];
  // 根节点与一级子节点的连接
  firstLevelNodes.forEach(node => {
    links.push({
      source: 'root',
      target: node.id
    });
  });
  // "项目一 认识新能源汽车"与子节点的连接
  project1Nodes.forEach(node => {
    links.push({
      source: '1', // "项目一 认识新能源汽车"
      target: node.id
    });
  });
  // "项目二 探索电动汽车的基本机构与工作原理"与子节点的连接
  project2Nodes.forEach(node => {
    links.push({
      source: '4', // "项目二 探索电动汽车的基本机构与工作原理"
      target: node.id
    });
  });
  // "项目七 电动汽车制动系统维护"与子节点的连接
  project7Nodes.forEach(node => {
    links.push({
      source: '2', // "项目七 电动汽车制动系统维护"
      target: node.id
    });
  });
  // "项目十 电动汽车充电系统的构造与维修"与子节点的连接
  project10Nodes.forEach(node => {
    links.push({
      source: '3', // "项目十 电动汽车充电系统的构造与维修"
      target: node.id
    });
  });

  return (
    <div className="app">
      <header className="header">
        <h1>新能源汽车技术知识图谱</h1>
      </header>
      <div className="graph-container">
        <ForceGraph2D
          ref={forceGraphRef}
          width={window.innerWidth}
          height={window.innerHeight - 100}
          graphData={{ nodes, links }}
          nodeRelSize={12}
          nodeCanvasObject={(node, ctx, globalScale) => {
            const label = node.label;
            // 为不同类型的节点设置不同的半径
            const baseRadius = 25;
            const rootRadius = 50;
            const projectRadius = 35;
            
            // 检查当前节点是否被悬停
            const isHovered = hoveredNode && hoveredNode.id === node.id;
            
            // 为不同类型的节点设置不同的半径
            let radius;
            if (node.group === 0) {
              radius = rootRadius;
            } else if (['1', '2', '3', '4'].includes(node.id)) {
              radius = projectRadius;
            } else {
              radius = baseRadius;
            }
            
            // 为根节点和项目节点绘制八边形，为其他节点绘制圆形
            if (node.group === 0 || ['1', '2', '3', '4'].includes(node.id)) {
              // 为根节点和项目节点添加光晕效果
              const glowRadius = isHovered ? radius + 20 : radius + 10;
              const glowOpacity = isHovered ? 0.6 : 0.3;
              // 绘制光晕
              ctx.beginPath();
              for (let i = 0; i < 8; i++) {
                const angle = (i * Math.PI) / 4;
                const x = node.x + glowRadius * Math.cos(angle);
                const y = node.y + glowRadius * Math.sin(angle);
                if (i === 0) {
                  ctx.moveTo(x, y);
                } else {
                  ctx.lineTo(x, y);
                }
              }
              ctx.closePath();
              ctx.fillStyle = `rgba(99, 179, 237, ${glowOpacity})`;
              ctx.fill();
              
              // 绘制八边形
              ctx.beginPath();
              for (let i = 0; i < 8; i++) {
                const angle = (i * Math.PI) / 4;
                const x = node.x + radius * Math.cos(angle);
                const y = node.y + radius * Math.sin(angle);
                if (i === 0) {
                  ctx.moveTo(x, y);
                } else {
                  ctx.lineTo(x, y);
                }
              }
              ctx.closePath();
              // 设置填充和描边颜色
              const fillOpacity = isHovered ? 1 : (hoveredNode ? 0.5 : 1);
              ctx.fillStyle = `rgba(43, 78, 183, ${fillOpacity})`;
              ctx.strokeStyle = isHovered ? '#63b3ed' : (hoveredNode ? 'rgba(99, 179, 237, 0.5)' : '#63b3ed');
              ctx.lineWidth = isHovered ? 3 : 2;
            } else {
              // 为三级节点添加光晕效果
              const glowRadius = isHovered ? radius + 15 : radius + 8;
              const glowOpacity = isHovered ? 0.6 : 0.3;
              // 绘制光晕
              ctx.beginPath();
              ctx.arc(node.x, node.y, glowRadius, 0, 2 * Math.PI, false);
              ctx.fillStyle = `rgba(99, 179, 237, ${glowOpacity})`;
              ctx.fill();
              
              // 为三级节点绘制圆形
              ctx.beginPath();
              ctx.arc(node.x, node.y, radius, 0, 2 * Math.PI, false);
              const fillOpacity = isHovered ? 1 : (hoveredNode ? 0.5 : 1);
              ctx.fillStyle = `rgba(44, 149, 183, ${fillOpacity})`;
              ctx.strokeStyle = isHovered ? '#63b3ed' : (hoveredNode ? 'rgba(99, 179, 237, 0.5)' : '#63b3ed');
              ctx.lineWidth = isHovered ? 3 : 2;
            }
            
            ctx.fill();
            ctx.stroke();
            
            // 为不同类型的节点设置不同的字体大小
            const baseFontSize = 9;
            const rootFontSize = 18;
            const projectFontSize = 14;
            let fontSize;
            if (node.group === 0) {
              fontSize = rootFontSize;
            } else if (['1', '2', '3', '4'].includes(node.id)) {
              fontSize = projectFontSize;
            } else {
              fontSize = baseFontSize;
            }
            
            ctx.fillStyle = isHovered ? 'white' : (hoveredNode ? 'rgba(255, 255, 255, 0.5)' : 'white');
            ctx.font = `bold ${fontSize}px Arial`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            
            // 实现文本折行，hover时显示完整文本
            const maxWidth = radius * 2 - 10;
            const lines = [];
            let currentLine = '';
            
            // 逐字处理中文文本
            for (let i = 0; i < label.length; i++) {
              const char = label[i];
              const testLine = currentLine + char;
              const metrics = ctx.measureText(testLine);
              const testWidth = metrics.width;
              
              if (testWidth <= maxWidth) {
                currentLine = testLine;
              } else {
                lines.push(currentLine);
                currentLine = char;
              }
            }
            lines.push(currentLine);
            
            // 限制最大行数，hover时显示更多行
            const maxLines = isHovered ? 4 : 2;
            const displayLines = lines.slice(0, maxLines);
            if (lines.length > maxLines) {
              displayLines[maxLines - 1] = displayLines[maxLines - 1] + '...';
            }
            
            // 计算文本位置，确保居中显示
            const lineHeight = 10;
            const firstLineY = node.y - (displayLines.length - 1) * lineHeight / 2;
            
            // 绘制文本
            displayLines.forEach((line, index) => {
              ctx.fillText(line, node.x, firstLineY + index * lineHeight);
            });
          }}
          linkColor={() => "#fff"}
          linkWidth={2}
          linkDirectionalArrowLength={8}
          linkDirectionalArrowRelPos={0.9}
          linkDirectionalArrowColor="#fff"
          onNodeClick={(node) => {
            console.log('Clicked node:', node);
          }}
          onNodeHover={(node) => {
            setHoveredNode(node);
          }}
          onNodeLeave={() => {
            setHoveredNode(null);
          }}
          onNodeDragStart={(node) => {
            // 开始拖拽时移除固定位置属性
            delete node.fx;
            delete node.fy;
          }}
          enableNodeDrag={true}
          enableZoom={true}
          backgroundColor="transparent"
        />
        {/* 放大缩小按钮 */}
        <div className="zoom-controls">
          <button className="zoom-button zoom-in" onClick={zoomIn}>
            <span className="zoom-icon">+</span>
          </button>
          <button className="zoom-button zoom-out" onClick={zoomOut}>
            <span className="zoom-icon">-</span>
          </button>
        </div>
      </div>
      <footer className="footer">
      </footer>
    </div>
  );
}

export default App;
