// Utility functions for the Clean to Heal application

// Date and time utilities
class DateUtils {
  static formatDate(date, locale = 'pt-PT') {
    if (typeof date === 'string') {
      date = new Date(date);
    }
    return date.toLocaleDateString(locale);
  }
  
  static formatTime(date, locale = 'pt-PT') {
    if (typeof date === 'string') {
      date = new Date(date);
    }
    return date.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' });
  }
  
  static formatDateTime(date, locale = 'pt-PT') {
    return `${this.formatDate(date, locale)} ${this.formatTime(date, locale)}`;
  }
  
  static getDaysBetween(date1, date2) {
    const d1 = new Date(date1);
    const d2 = new Date(date2);
    const diffTime = Math.abs(d2 - d1);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }
  
  static getHoursBetween(date1, date2) {
    const d1 = new Date(date1);
    const d2 = new Date(date2);
    const diffTime = Math.abs(d2 - d1);
    return diffTime / (1000 * 60 * 60);
  }
  
  static isToday(date) {
    const today = new Date();
    const checkDate = new Date(date);
    return today.toDateString() === checkDate.toDateString();
  }
  
  static getLastNDays(n) {
    const dates = [];
    const today = new Date();
    
    for (let i = 0; i < n; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      dates.push(date.toISOString().split('T')[0]);
    }
    
    return dates.reverse();
  }
}

// String utilities
class StringUtils {
  static capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  }
  
  static truncate(str, length, suffix = '...') {
    if (str.length <= length) return str;
    return str.substring(0, length) + suffix;
  }
  
  static slugify(str) {
    return str
      .toLowerCase()
      .replace(/[^a-z0-9 -]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim('-');
  }
  
  static removeAccents(str) {
    return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }
  
  static searchMatch(searchTerm, text) {
    const normalizedSearch = this.removeAccents(searchTerm.toLowerCase());
    const normalizedText = this.removeAccents(text.toLowerCase());
    return normalizedText.includes(normalizedSearch);
  }
}

// Number utilities
class NumberUtils {
  static round(num, decimals = 2) {
    return Math.round(num * Math.pow(10, decimals)) / Math.pow(10, decimals);
  }
  
  static formatNumber(num, locale = 'pt-PT') {
    return new Intl.NumberFormat(locale).format(num);
  }
  
  static clamp(num, min, max) {
    return Math.min(Math.max(num, min), max);
  }
  
  static average(numbers) {
    if (numbers.length === 0) return 0;
    const sum = numbers.reduce((a, b) => a + b, 0);
    return sum / numbers.length;
  }
  
  static median(numbers) {
    if (numbers.length === 0) return 0;
    const sorted = numbers.slice().sort((a, b) => a - b);
    const middle = Math.floor(sorted.length / 2);
    
    if (sorted.length % 2 === 0) {
      return (sorted[middle - 1] + sorted[middle]) / 2;
    }
    return sorted[middle];
  }
}

// Array utilities
class ArrayUtils {
  static unique(array) {
    return [...new Set(array)];
  }
  
  static groupBy(array, key) {
    return array.reduce((groups, item) => {
      const group = item[key];
      if (!groups[group]) {
        groups[group] = [];
      }
      groups[group].push(item);
      return groups;
    }, {});
  }
  
  static sortBy(array, key, direction = 'asc') {
    return array.slice().sort((a, b) => {
      const aVal = a[key];
      const bVal = b[key];
      
      if (direction === 'desc') {
        return bVal - aVal;
      }
      return aVal - bVal;
    });
  }
  
  static chunk(array, size) {
    const chunks = [];
    for (let i = 0; i < array.length; i += size) {
      chunks.push(array.slice(i, i + size));
    }
    return chunks;
  }
  
  static shuffle(array) {
    const shuffled = array.slice();
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }
}

// DOM utilities
class DOMUtils {
  static createElement(tag, className = '', textContent = '') {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (textContent) element.textContent = textContent;
    return element;
  }
  
  static removeAllChildren(element) {
    while (element.firstChild) {
      element.removeChild(element.firstChild);
    }
  }
  
  static fadeIn(element, duration = 300) {
    element.style.opacity = '0';
    element.style.display = 'block';
    
    const start = performance.now();
    
    function fade(currentTime) {
      const elapsed = currentTime - start;
      const progress = elapsed / duration;
      
      if (progress < 1) {
        element.style.opacity = progress.toString();
        requestAnimationFrame(fade);
      } else {
        element.style.opacity = '1';
      }
    }
    
    requestAnimationFrame(fade);
  }
  
  static fadeOut(element, duration = 300) {
    const start = performance.now();
    const startOpacity = parseFloat(element.style.opacity) || 1;
    
    function fade(currentTime) {
      const elapsed = currentTime - start;
      const progress = elapsed / duration;
      
      if (progress < 1) {
        element.style.opacity = (startOpacity * (1 - progress)).toString();
        requestAnimationFrame(fade);
      } else {
        element.style.opacity = '0';
        element.style.display = 'none';
      }
    }
    
    requestAnimationFrame(fade);
  }
  
  static smoothScrollTo(element, duration = 500) {
    const targetPosition = element.offsetTop;
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    const startTime = performance.now();
    
    function ease(t, b, c, d) {
      t /= d / 2;
      if (t < 1) return c / 2 * t * t + b;
      t--;
      return -c / 2 * (t * (t - 2) - 1) + b;
    }
    
    function animation(currentTime) {
      const timeElapsed = currentTime - startTime;
      const run = ease(timeElapsed, startPosition, distance, duration);
      window.scrollTo(0, run);
      
      if (timeElapsed < duration) {
        requestAnimationFrame(animation);
      }
    }
    
    requestAnimationFrame(animation);
  }
}

// Storage utilities (using variables instead of localStorage)
class StorageUtils {
  static storage = new Map();
  
  static set(key, value) {
    try {
      this.storage.set(key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.error('Error saving data:', e);
      return false;
    }
  }
  
  static get(key, defaultValue = null) {
    try {
      const value = this.storage.get(key);
      return value ? JSON.parse(value) : defaultValue;
    } catch (e) {
      console.error('Error loading data:', e);
      return defaultValue;
    }
  }
  
  static remove(key) {
    return this.storage.delete(key);
  }
  
  static clear() {
    this.storage.clear();
  }
  
  static has(key) {
    return this.storage.has(key);
  }
  
  static keys() {
    return Array.from(this.storage.keys());
  }
}

// Validation utilities
class ValidationUtils {
  static isEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
  
  static isValidDate(dateString) {
    const date = new Date(dateString);
    return date instanceof Date && !isNaN(date);
  }
  
  static isNumeric(value) {
    return !isNaN(parseFloat(value)) && isFinite(value);
  }
  
  static isInRange(value, min, max) {
    const num = parseFloat(value);
    return num >= min && num <= max;
  }
  
  static isValidTime(timeString) {
    const timeRegex = /^([01]?[0-9]|2[0-3]):[0-5][0-9]$/;
    return timeRegex.test(timeString);
  }
  
  static sanitizeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }
}

// Recipe utilities
class RecipeUtils {
  static parseIngredient(ingredient) {
    // Extract quantity, unit and name from ingredient string
    const regex = /(\d+(?:\.\d+)?(?:\/\d+)?)?\s*([^\d\s]+)?\s*(.+)/;
    const match = ingredient.match(regex);
    
    if (match) {
      return {
        quantity: match[1] || '',
        unit: match[2] || '',
        name: match[3] || ingredient
      };
    }
    
    return {
      quantity: '',
      unit: '',
      name: ingredient
    };
  }
  
  static multiplyIngredient(ingredient, multiplier) {
    if (multiplier === 1) return ingredient;
    
    // Simple multiplication for common measurements
    return ingredient.replace(/(\d+(?:\.\d+)?)/g, (match) => {
      const num = parseFloat(match) * multiplier;
      return num % 1 === 0 ? num.toString() : NumberUtils.round(num, 2).toString();
    });
  }
  
  static convertUnits(quantity, fromUnit, toUnit) {
    // Basic unit conversion for common cooking measurements
    const conversions = {
      'colher chá': {
        'ml': 5,
        'colher sopa': 1/3
      },
      'colher sopa': {
        'ml': 15,
        'colher chá': 3
      },
      'chávena': {
        'ml': 240,
        'colher sopa': 16
      }
    };
    
    if (conversions[fromUnit] && conversions[fromUnit][toUnit]) {
      return quantity * conversions[fromUnit][toUnit];
    }
    
    return quantity; // No conversion available
  }
}

// Health tracking utilities
class HealthUtils {
  static calculateBeetTestResult(consumptionTime, colorationTime) {
    const hours = DateUtils.getHoursBetween(consumptionTime, colorationTime);
    
    if (hours <= 12) {
      return {
        category: 'fast',
        hours: hours,
        interpretation: 'Trânsito muito rápido - pode não absorver nutrientes adequadamente'
      };
    } else if (hours <= 18) {
      return {
        category: 'normal',
        hours: hours,
        interpretation: 'Trânsito intestinal normal'
      };
    } else {
      return {
        category: 'slow',
        hours: hours,
        interpretation: 'Trânsito lento - comida pode estar a fermentar'
      };
    }
  }
  
  static calculateEnergyTrend(energyLogs) {
    if (energyLogs.length < 2) return 'insufficient_data';
    
    const recent = energyLogs.slice(-7); // Last 7 days
    const previous = energyLogs.slice(-14, -7); // Previous 7 days
    
    if (previous.length === 0) return 'insufficient_data';
    
    const recentAvg = NumberUtils.average(recent.map(log => log.energyMorning));
    const previousAvg = NumberUtils.average(previous.map(log => log.energyMorning));
    
    const change = ((recentAvg - previousAvg) / previousAvg) * 100;
    
    if (change > 10) return 'improving';
    if (change < -10) return 'declining';
    return 'stable';
  }
  
  static calculateDigestiveScore(dailyLogs) {
    if (dailyLogs.length === 0) return 0;
    
    const recent = dailyLogs.slice(-7);
    let score = 0;
    let factors = 0;
    
    // Bowel movements frequency (ideal: 2-3 per day)
    const avgBowel = NumberUtils.average(recent.map(log => log.bowelMovements));
    if (avgBowel >= 2 && avgBowel <= 3) {
      score += 25;
    } else if (avgBowel >= 1 && avgBowel < 2) {
      score += 15;
    } else if (avgBowel > 3 && avgBowel <= 4) {
      score += 20;
    } else {
      score += 5;
    }
    factors++;
    
    // Consistency (formed is best)
    const formedCount = recent.filter(log => log.consistency === 'formed').length;
    score += (formedCount / recent.length) * 25;
    factors++;
    
    // Energy levels
    const avgEnergy = NumberUtils.average(recent.map(log => log.energyMorning));
    score += (avgEnergy / 10) * 25;
    factors++;
    
    // Gas levels (lower is better)
    const avgGas = NumberUtils.average(recent.map(log => log.gasLevel));
    score += ((10 - avgGas) / 10) * 25;
    factors++;
    
    return Math.round(score);
  }
}

// Chart utilities
class ChartUtils {
  static getChartColors() {
    return [
      '#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F',
      '#DB4545', '#D2BA4C', '#964325', '#944454', '#13343B'
    ];
  }
  
  static createProgressChartConfig(labels, datasets) {
    return {
      type: 'line',
      data: {
        labels: labels,
        datasets: datasets.map((dataset, index) => ({
          ...dataset,
          borderColor: this.getChartColors()[index % this.getChartColors().length],
          backgroundColor: this.getChartColors()[index % this.getChartColors().length] + '20',
          tension: 0.1
        }))
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top'
          }
        },
        scales: {
          y: {
            beginAtZero: true
          }
        }
      }
    };
  }
  
  static createDoughnutChartConfig(data, labels) {
    return {
      type: 'doughnut',
      data: {
        labels: labels,
        datasets: [{
          data: data,
          backgroundColor: this.getChartColors().slice(0, data.length)
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom'
          }
        }
      }
    };
  }
}

// Export utilities for global access
if (typeof window !== 'undefined') {
  window.DateUtils = DateUtils;
  window.StringUtils = StringUtils;
  window.NumberUtils = NumberUtils;
  window.ArrayUtils = ArrayUtils;
  window.DOMUtils = DOMUtils;
  window.StorageUtils = StorageUtils;
  window.ValidationUtils = ValidationUtils;
  window.RecipeUtils = RecipeUtils;
  window.HealthUtils = HealthUtils;
  window.ChartUtils = ChartUtils;
}

// Common utility functions for backwards compatibility
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    DateUtils,
    StringUtils,
    NumberUtils,
    ArrayUtils,
    DOMUtils,
    StorageUtils,
    ValidationUtils,
    RecipeUtils,
    HealthUtils,
    ChartUtils
  };
}