import React, { useState } from 'react';
import Footeralter from '../Footeralter';
import './BoxCalculator.css';

const BoxCalculator = () => {
  const [length, setLength] = useState('');
  const [width, setWidth] = useState('');
  const [height, setHeight] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const calculateCardboard = () => {
    const enteredLength = Number(length);
    const enteredWidth = Number(width);
    const h = Number(height);
    if (![enteredLength, enteredWidth, h].every(Number.isFinite) || !(enteredLength > 0 && enteredWidth > 0 && h > 0)) {
      setError('請輸入大於 0 的長、寬、高。');
      setResult(null);
      return;
    }

    const l = Math.max(enteredLength, enteredWidth);
    const w = Math.min(enteredLength, enteredWidth);
    const cardboardLength = 2 * (l + w);
    const cardboardWidth = h + w;
    setError('');
    setResult({
      length: l,
      width: w,
      height: h,
      cardboardLength,
      cardboardWidth,
      area: cardboardLength * cardboardWidth,
    });
  };

  const maxBoxLength = result ? Math.max(result.length, result.width, result.height) : 1;
  const boxScale = result ? 120 / maxBoxLength : 1;
  const boxL = result ? result.length * boxScale : 120;
  const boxW = result ? result.width * boxScale : 80;
  const boxH = result ? result.height * boxScale : 70;
  const boxDepthX = boxW * 0.5;
  const boxDepthY = boxW * 0.42;
  const boxX = 72;
  const boxY = 82;
  const cardboardScale = result
    ? Math.min(280 / result.cardboardLength, 150 / result.cardboardWidth)
    : 1;
  const cardboardL = result ? result.cardboardLength * cardboardScale : 250;
  const cardboardW = result ? result.cardboardWidth * cardboardScale : 150;
  const cardboardX = (360 - cardboardL) / 2;
  const cardboardY = 36 + (150 - cardboardW) / 2;
  const flapDepth = result ? result.width * cardboardScale / 2 : 20;
  const bodyY = cardboardY + flapDepth;
  const bodyHeight = result ? result.height * cardboardScale : cardboardW - flapDepth * 2;
  const bodyPanelWidths = result
    ? [result.length, result.width, result.length, result.width].map((panel) => panel * cardboardScale)
    : [cardboardL / 4, cardboardL / 4, cardboardL / 4, cardboardL / 4];
  const panelFolds = bodyPanelWidths.slice(0, -1).reduce((folds, panelWidth, index) => {
    folds.push((folds[index - 1] || 0) + panelWidth);
    return folds;
  }, []);

  return (
    <main className='calculator-page'>
      <div className='calculator-heading'>
        <p>線上工具</p>
        <h1>紙箱尺寸計算</h1>
        <span>輸入紙箱長、寬、高，即時計算紙板尺寸並預覽展開壓線。</span>
      </div>

      <div className='calculator-card'>
        <div className='calculator-form'>
          <label>紙箱長度（cm）<input type='number' min='0' step='any' value={length} onChange={(event) => setLength(event.target.value)} placeholder='例如 30' /></label>
          <label>紙箱寬度（cm）<input type='number' min='0' step='any' value={width} onChange={(event) => setWidth(event.target.value)} placeholder='例如 20' /></label>
          <label>紙箱高度（cm）<input type='number' min='0' step='any' value={height} onChange={(event) => setHeight(event.target.value)} placeholder='例如 15' /></label>
          <p className='calculator-helper'>長、寬輸入順序不限，系統會自動將較大的邊長列為長度。</p>
          <button type='button' className='calculator-submit' onClick={calculateCardboard}>開始計算</button>
        </div>

        {error && <p className='calculator-error' role='alert'>{error}</p>}
        {result && (
          <div className='calculator-output'>
            <div className='calculator-result'>
              <p>建議規格</p>
              <h2>{result.cardboardLength.toFixed(1)} × {result.cardboardWidth.toFixed(1)} cm</h2>
              <span>紙板面積：{result.area.toFixed(1)} cm²</span>
              <span className='carton-dimensions'>紙箱：長 {result.length.toFixed(1)} × 寬 {result.width.toFixed(1)} × 高 {result.height.toFixed(1)} cm</span>
            </div>
            <div className='calculator-preview'>
              <figure className='preview-item'>
                <figcaption>紙箱立體預覽</figcaption>
                <svg className='box-preview' viewBox='0 0 360 220' role='img' aria-label={`${result.length.toFixed(1)} 長 × ${result.width.toFixed(1)} 寬 × ${result.height.toFixed(1)} 高紙箱預覽`}>
                  <defs>
                    <linearGradient id='boxFace' x1='0' y1='0' x2='1' y2='1'>
                      <stop offset='0%' stopColor='#f6dc9d'/>
                      <stop offset='100%' stopColor='#d99a31'/>
                    </linearGradient>
                  </defs>
                  <path d={`M ${boxX} ${boxY} L ${boxX + boxL} ${boxY} L ${boxX + boxL + boxW * 0.5} ${boxY - boxW * 0.42} L ${boxX + boxW * 0.5} ${boxY - boxW * 0.42} Z`} fill='#ecd49a' stroke='#172033' strokeWidth='3' />
                  <path d={`M ${boxX} ${boxY} L ${boxX + boxL} ${boxY} L ${boxX + boxL} ${boxY + boxH} L ${boxX} ${boxY + boxH} Z`} fill='url(#boxFace)' stroke='#172033' strokeWidth='3' />
                  <path d={`M ${boxX + boxL} ${boxY} L ${boxX + boxL + boxW * 0.5} ${boxY - boxW * 0.42} L ${boxX + boxL + boxW * 0.5} ${boxY - boxW * 0.42 + boxH} L ${boxX + boxL} ${boxY + boxH} Z`} fill='#c98c2d' stroke='#172033' strokeWidth='3' />
                  <line
                    x1={boxX + boxW * 0.25}
                    y1={boxY - boxW * 0.21}
                    x2={boxX + boxL + boxW * 0.25}
                    y2={boxY - boxW * 0.21}
                    stroke='#fff'
                    strokeOpacity='0.78'
                    strokeWidth='2'
                    strokeDasharray='7 5'
                  />
                  <text x={boxX + boxL / 2} y={boxY + boxH + 20} textAnchor='middle'>L {result.length.toFixed(1)} cm</text>
                  <text
                    x={boxX + boxL + boxDepthX + 12}
                    y={boxY - boxDepthY * 0.5 + 4}
                    textAnchor='start'
                  >
                    W {result.width.toFixed(1)} cm
                  </text>
                  <text x={boxX - 8} y={boxY + boxH * 0.5} textAnchor='end'>H {result.height.toFixed(1)} cm</text>
                </svg>
              </figure>
              <figure className='preview-item'>
                <figcaption>紙板展開預覽</figcaption>
                <svg className='cardboard-preview' viewBox='0 0 360 220' role='img' aria-label={`展開紙板：長 ${result.cardboardLength.toFixed(1)} 公分，寬 ${result.cardboardWidth.toFixed(1)} 公分，長寬面板依序為 ${result.length.toFixed(1)}、${result.width.toFixed(1)}、${result.length.toFixed(1)}、${result.width.toFixed(1)} 公分`}>
                  {bodyPanelWidths.map((panelWidth, index) => {
                    const panelX = cardboardX + bodyPanelWidths.slice(0, index).reduce((sum, value) => sum + value, 0);
                    const panelColor = index % 2 === 0 ? '#f3d58e' : '#f8e9c5';
                    return (
                      <g key={`panel-${index}`}>
                        <rect x={panelX} y={cardboardY} width={panelWidth} height={flapDepth} fill={panelColor} />
                        <rect x={panelX} y={bodyY} width={panelWidth} height={bodyHeight} fill={index % 2 === 0 ? '#e7bd65' : '#efd69c'} />
                        <rect x={panelX} y={bodyY + bodyHeight} width={panelWidth} height={flapDepth} fill={panelColor} />
                      </g>
                    );
                  })}
                  <rect x={cardboardX} y={cardboardY} width={cardboardL} height={cardboardW} fill='none' stroke='#172033' strokeWidth='2'/>
                  {panelFolds.map((fold) => (
                    <line key={`vertical-fold-${fold}`} x1={cardboardX + fold} y1={bodyY} x2={cardboardX + fold} y2={bodyY + bodyHeight} className='crease-line'/>
                  ))}
                  <line x1={cardboardX} y1={bodyY} x2={cardboardX + cardboardL} y2={bodyY} className='crease-line'/>
                  <line x1={cardboardX} y1={bodyY + bodyHeight} x2={cardboardX + cardboardL} y2={bodyY + bodyHeight} className='crease-line'/>
                  <text x='180' y='18' textAnchor='middle'>{result.cardboardLength.toFixed(1)} cm</text>
                  <text
                    x={cardboardX + cardboardL + 12}
                    y={cardboardY + cardboardW / 2}
                    textAnchor='middle'
                    transform={`rotate(90 ${cardboardX + cardboardL + 12} ${cardboardY + cardboardW / 2})`}
                  >
                    {result.cardboardWidth.toFixed(1)} cm
                  </text>
                  <text x={cardboardX + bodyPanelWidths[0] / 2} y={bodyY + bodyHeight / 2 + 4} textAnchor='middle' className='panel-label'>L</text>
                  <text x={cardboardX + bodyPanelWidths[0] + bodyPanelWidths[1] / 2} y={bodyY + bodyHeight / 2 + 4} textAnchor='middle' className='panel-label'>W</text>
                  <text x={cardboardX + bodyPanelWidths[0] + bodyPanelWidths[1] + bodyPanelWidths[2] / 2} y={bodyY + bodyHeight / 2 + 4} textAnchor='middle' className='panel-label'>L</text>
                  <text x={cardboardX + bodyPanelWidths[0] + bodyPanelWidths[1] + bodyPanelWidths[2] + bodyPanelWidths[3] / 2} y={bodyY + bodyHeight / 2 + 4} textAnchor='middle' className='panel-label'>W</text>
                </svg>
                <p className='preview-legend'><span aria-hidden='true' /> 虛線為紙箱壓線</p>
              </figure>
            </div>
          </div>
        )}
      </div>

      <Footeralter />
    </main>
  );
};

export default BoxCalculator;
