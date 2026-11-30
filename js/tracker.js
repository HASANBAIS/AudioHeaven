// AudioHaven - Package Tracking Engine & Interactive Timeline Renderer

const TrackerEngine = {
  // Format Indonesian Rupiah
  formatRupiah(amount) {
    return 'Rp ' + Number(amount).toLocaleString('id-ID');
  },

  // Get status color configuration
  getStatusBadge(status) {
    switch (status) {
      case 'Delivered':
        return '<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200"><span class="w-2 h-2 rounded-full bg-emerald-500"></span>Delivered</span>';
      case 'Out for Delivery':
        return '<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200"><span class="w-2 h-2 rounded-full bg-blue-500 badge-pulse"></span>Out for Delivery</span>';
      case 'Shipped':
        return '<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200"><span class="w-2 h-2 rounded-full bg-indigo-500"></span>In Transit</span>';
      case 'Processing':
        return '<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200"><span class="w-2 h-2 rounded-full bg-amber-500"></span>Processing & Tested</span>';
      case 'Pending':
      default:
        return '<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200"><span class="w-2 h-2 rounded-full bg-slate-400"></span>Pending</span>';
    }
  },

  // Render the full interactive package tracker modal or section
  renderTrackingModal(order) {
    if (!order) return '';

    const timelineHtml = order.trackingTimeline.map((item, idx) => {
      const isCompleted = item.status === 'completed';
      const isCurrent = item.status === 'current';
      
      let iconColor = 'bg-slate-200 text-slate-500 border-slate-300';
      let statusClass = '';
      
      if (isCompleted) {
        iconColor = 'bg-emerald-500 text-white border-emerald-600 shadow-sm';
        statusClass = 'is-completed';
      } else if (isCurrent) {
        iconColor = 'bg-blue-600 text-white border-blue-700 ring-4 ring-blue-100 shadow-md';
        statusClass = 'is-current';
      }

      const iconCheck = isCompleted
        ? `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>`
        : isCurrent 
        ? `<svg class="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path></svg>`
        : `<span class="text-xs font-bold">${item.step}</span>`;

      return `
        <div class="tracking-step flex gap-4 pb-6 ${statusClass}">
          <div class="flex-shrink-0 relative z-10">
            <div class="w-8 h-8 rounded-full border flex items-center justify-center ${iconColor}">
              ${iconCheck}
            </div>
          </div>
          <div class="flex-1 pt-0.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h4 class="text-sm font-bold ${isCurrent ? 'text-blue-600' : isCompleted ? 'text-slate-900' : 'text-slate-400'}">
                ${item.title}
              </h4>
              <span class="text-xs font-mono-code ${isCurrent ? 'text-blue-600 font-semibold' : 'text-slate-400'}">
                ${item.time}
              </span>
            </div>
            <p class="text-xs mt-1 leading-relaxed ${isCurrent ? 'text-slate-700 font-medium' : isCompleted ? 'text-slate-600' : 'text-slate-400'}">
              ${item.description}
            </p>
          </div>
        </div>
      `;
    }).join('');

    const itemsSummaryHtml = order.items.map(i => `
      <div class="flex items-center gap-3 py-2 border-b border-slate-100 last:border-0 text-xs">
        <img src="${i.image}" class="w-10 h-10 object-cover rounded border border-slate-200" alt="${i.name}">
        <div class="flex-1">
          <p class="font-semibold text-slate-800">${i.name}</p>
          <p class="text-slate-500">${i.qty}x · ${this.formatRupiah(i.price)}</p>
        </div>
        <div class="text-right font-medium text-slate-800">
          ${this.formatRupiah(i.price * i.qty)}
        </div>
      </div>
    `).join('');

    return `
      <div id="tracking-modal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm modal-overlay">
        <div class="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden modal-content">
          
          <!-- Modal Header -->
          <div class="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
            <div>
              <div class="flex items-center gap-2">
                <span class="text-xs font-mono-code font-bold uppercase tracking-wider text-slate-500">Live Package Tracking</span>
                ${this.getStatusBadge(order.status)}
              </div>
              <h3 class="text-lg font-bold text-slate-900 mt-1">Order #${order.id}</h3>
            </div>
            <button onclick="document.getElementById('tracking-modal').remove()" class="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
          </div>

          <!-- Modal Body -->
          <div class="p-6 overflow-y-auto space-y-6">
            
            <!-- Quick Courier & Tracking Card -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3 p-4 bg-blue-50/50 rounded-xl border border-blue-100">
              <div>
                <p class="text-[11px] font-medium text-blue-900/70 uppercase tracking-wide">Tracking Number</p>
                <p class="text-sm font-mono-code font-bold text-blue-950 mt-0.5 select-all">${order.trackingNumber}</p>
              </div>
              <div>
                <p class="text-[11px] font-medium text-blue-900/70 uppercase tracking-wide">Logistics Partner</p>
                <p class="text-sm font-semibold text-blue-950 mt-0.5">${order.courierName}</p>
              </div>
              <div>
                <p class="text-[11px] font-medium text-blue-900/70 uppercase tracking-wide">Estimated Arrival</p>
                <p class="text-sm font-semibold text-blue-950 mt-0.5">${order.estimatedDelivery}</p>
              </div>
            </div>

            <!-- Acoustic Quality Inspection Stamp -->
            <div class="flex items-center gap-3 p-3 bg-emerald-50/70 border border-emerald-200 rounded-xl text-xs text-emerald-800">
              <div class="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center flex-shrink-0">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              </div>
              <div>
                <span class="font-bold">AudioHaven Acoustic Verified:</span> Channel balance, frequency sweep, and connector integrity checked prior to sealed dispatch.
              </div>
            </div>

            <!-- Tracking Timeline -->
            <div>
              <h4 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">Tracking History & Checkpoints</h4>
              <div class="pl-1">
                ${timelineHtml}
              </div>
            </div>

            <!-- Destination & Items -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
              <div class="bg-slate-50 p-4 rounded-xl border border-slate-200/80">
                <h5 class="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Shipping Destination</h5>
                <p class="text-xs font-semibold text-slate-900">${order.buyerName} (${order.buyerPhone})</p>
                <p class="text-xs text-slate-600 mt-1 leading-relaxed">${order.shippingAddress}</p>
              </div>
              <div class="bg-slate-50 p-4 rounded-xl border border-slate-200/80">
                <h5 class="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Package Contents (${order.items.length})</h5>
                <div>
                  ${itemsSummaryHtml}
                </div>
                <div class="mt-2 pt-2 border-t border-slate-200 flex justify-between text-xs font-bold text-slate-900">
                  <span>Total Paid</span>
                  <span>${this.formatRupiah(order.subtotal + (order.shippingFee || 0))}</span>
                </div>
              </div>
            </div>

          </div>

          <!-- Modal Footer -->
          <div class="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
            <span class="text-xs text-slate-500">Need audio setup assistance? Contact support@audiohaven.id</span>
            <button onclick="document.getElementById('tracking-modal').remove()" class="btn-secondary text-xs py-2 px-4">
              Close Tracker
            </button>
          </div>

        </div>
      </div>
    `;
  }
};

window.TrackerEngine = TrackerEngine;
