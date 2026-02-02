/**
 * -------------------------------------------------------------------------
 * ShareTicket plugin for GLPI
 * -------------------------------------------------------------------------
 *
 * MIT License
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 * -------------------------------------------------------------------------
 * @copyright Copyright (C) 2026 by Mateus Felipe Gonçalves.
 * @author    Mateus Felipe Gonçalves <contact@mateusf.com>
 * @license   MIT https://opensource.org/licenses/mit-license.php
 * @link      https://mateusf.com
 * -------------------------------------------------------------------------
 */

(function() {
    'use strict';

    /**
     * Check if we are on a ticket form page
     */
    function isTicketFormPage() {
        return window.location.pathname.includes('/front/ticket.form.php');
    }

    /**
     * Get ticket ID from URL
     */
    function getTicketId() {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get('id');
    }

    /**
     * Get the share URL for the current ticket
     */
    function getShareUrl(ticketId) {
        const baseUrl = window.location.origin + window.location.pathname.replace(/\/front\/ticket\.form\.php.*/, '');
        return baseUrl + '/front/ticket.form.php?id=' + ticketId;
    }

    /**
     * Copy text to clipboard
     */
    async function copyToClipboard(text) {
        try {
            await navigator.clipboard.writeText(text);
            return true;
        } catch (err) {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = text;
            textArea.style.position = 'fixed';
            textArea.style.left = '-999999px';
            textArea.style.top = '-999999px';
            document.body.appendChild(textArea);
            textArea.focus();
            textArea.select();
            try {
                document.execCommand('copy');
                textArea.remove();
                return true;
            } catch (err) {
                textArea.remove();
                return false;
            }
        }
    }

    /**
     * Show tooltip message
     */
    function showTooltip(button, message) {
        const tooltip = document.createElement('div');
        tooltip.className = 'shareticket-tooltip';
        tooltip.textContent = message;
        
        button.appendChild(tooltip);
        
        setTimeout(() => {
            tooltip.classList.add('show');
        }, 10);
        
        setTimeout(() => {
            tooltip.classList.remove('show');
            setTimeout(() => {
                tooltip.remove();
            }, 300);
        }, 2000);
    }

    /**
     * Create and inject the share button
     */
    function createShareButton(ticketId) {
        const shareUrl = getShareUrl(ticketId);
        
        // Create the button
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'btn btn-outline-secondary shareticket-btn';
        button.title = 'Copy ticket link to clipboard';
        button.innerHTML = `
            <i class="ti ti-share"></i>
            <span class="shareticket-btn-text">Share</span>
        `;
        
        // Add click handler
        button.addEventListener('click', async function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const success = await copyToClipboard(shareUrl);
            
            if (success) {
                showTooltip(button, 'Link copied!');
                button.classList.add('shareticket-copied');
                setTimeout(() => {
                    button.classList.remove('shareticket-copied');
                }, 2000);
            } else {
                showTooltip(button, 'Failed to copy');
            }
        });
        
        return button;
    }

    /**
     * Find the best location to inject the button
     */
    function injectButton(button) {
        // Try to find the main form actions area (GLPI 11.x structure)
        const possibleTargets = [
            // GLPI 11.x - Look for the toolbar or header actions
            '.card-header .d-flex',
            '.itil-header .d-flex',
            '.form-buttons',
            // Look for existing buttons near the ticket title
            '.card-header',
            '.itil-header',
            // Fallback: main content header
            '.main-content .card:first-child .card-header',
            '#mainformtable thead',
            // Legacy selectors
            '.firstbloc table:first-child tbody tr:first-child td:last-child'
        ];

        for (const selector of possibleTargets) {
            const target = document.querySelector(selector);
            if (target) {
                // Create a wrapper for the button
                const wrapper = document.createElement('div');
                wrapper.className = 'shareticket-wrapper';
                wrapper.appendChild(button);
                
                // Check if we can append to a flex container or need different placement
                if (target.classList.contains('d-flex')) {
                    target.appendChild(wrapper);
                } else {
                    target.insertBefore(wrapper, target.firstChild);
                }
                return true;
            }
        }
        
        // Ultimate fallback: create a floating button
        button.classList.add('shareticket-floating');
        document.body.appendChild(button);
        return true;
    }

    /**
     * Initialize the plugin
     */
    function init() {
        if (!isTicketFormPage()) {
            return;
        }
        
        const ticketId = getTicketId();
        if (!ticketId) {
            return;
        }
        
        // Wait for the DOM to be fully ready
        const checkAndInject = () => {
            // Check if button already exists
            if (document.querySelector('.shareticket-btn')) {
                return;
            }
            
            const button = createShareButton(ticketId);
            injectButton(button);
        };
        
        // Try immediately
        if (document.readyState === 'complete') {
            checkAndInject();
        } else {
            window.addEventListener('load', checkAndInject);
        }
        
        // Also try after a short delay for dynamic content
        setTimeout(checkAndInject, 500);
        setTimeout(checkAndInject, 1500);
    }

    // Run initialization
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
