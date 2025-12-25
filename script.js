const tooltip = document.querySelector('.tooltip__tooltip');
const tooltipAnchor = document.querySelector('.tooltip__anchor');

const showTooltip = () => {
  tooltip.classList.remove('tooltip__tooltip--hidden');
};

const hideTooltip = () => {
  tooltip.classList.add('tooltip__tooltip--hidden');
};

tooltipAnchor.addEventListener('mouseenter', showTooltip);
tooltipAnchor.addEventListener('focus', showTooltip);

tooltipAnchor.addEventListener('mouseleave', hideTooltip);
tooltipAnchor.addEventListener('blur', hideTooltip);
