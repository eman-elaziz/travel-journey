export function renderPlanPage() {
  return `
    <form id="trip-form" class="trip-form" novalidate>
      <section class="form-section">
        <h2>Where do you want to go?</h2>
        <p class="form-description">
          Start with your destination and travel dates.
        </p>

        <div class="form-field">
          <label for="destination">Destination *</label>
          <input
            id="destination"
            name="destination"
            type="text"
            placeholder="e.g. Italy, Paris, or a beach holiday"
            required
          />
          <small class="field-error" data-error-for="destination"></small>
        </div>

        <div class="form-grid">
          <div class="form-field">
            <label for="start-date">Start date *</label>
            <input id="start-date" name="startDate" type="date" required />
            <small class="field-error" data-error-for="startDate"></small>
          </div>

          <div class="form-field">
            <label for="end-date">End date *</label>
            <input id="end-date" name="endDate" type="date" required />
            <small class="field-error" data-error-for="endDate"></small>
          </div>
        </div>

        <div class="form-field">
          <label for="travelers">Number of travellers *</label>
          <input
            id="travelers"
            name="travelers"
            type="number"
            min="1"
            max="20"
            value="1"
            required
          />
          <small class="field-error" data-error-for="travelers"></small>
        </div>
      </section>

      <section class="form-section">
        <h2>Budget & interests</h2>
        <p class="form-description">
          Help us personalise your journey.
        </p>

        <div class="form-grid">
          <div class="form-field">
            <label for="budget">Total budget *</label>
            <input
              id="budget"
              name="budget"
              type="number"
              min="1"
              step="0.01"
              placeholder="e.g. 2500"
              required
            />
            <small class="field-error" data-error-for="budget"></small>
          </div>

          <div class="form-field">
            <label for="currency">Currency</label>
            <select id="currency" name="currency">
              <option value="USD">USD — US Dollar</option>
              <option value="EUR">EUR — Euro</option>
              <option value="EGP">EGP — Egyptian Pound</option>
              <option value="GBP">GBP — British Pound</option>
            </select>
          </div>
        </div>

        <fieldset class="interests-fieldset">
          <legend>What are you interested in? *</legend>

          <div class="interests-grid">
            <label class="interest-option">
              <input type="checkbox" name="interests" value="culture" />
              Culture & history
            </label>

            <label class="interest-option">
              <input type="checkbox" name="interests" value="food" />
              Food
            </label>

            <label class="interest-option">
              <input type="checkbox" name="interests" value="nature" />
              Nature
            </label>

            <label class="interest-option">
              <input type="checkbox" name="interests" value="shopping" />
              Shopping
            </label>

            <label class="interest-option">
              <input type="checkbox" name="interests" value="adventure" />
              Adventure
            </label>

            <label class="interest-option">
              <input type="checkbox" name="interests" value="relaxation" />
              Relaxation
            </label>
          </div>

          <small class="field-error" data-error-for="interests"></small>
        </fieldset>
      </section>

      <section class="form-section">
        <h2>Travel preferences</h2>

        <div class="form-grid">
          <div class="form-field">
            <label for="hotel-rating">Hotel rating</label>
            <select id="hotel-rating" name="hotelRating">
              <option value="any">Any rating</option>
              <option value="3">3 stars</option>
              <option value="4">4 stars</option>
              <option value="5">5 stars</option>
            </select>
          </div>

          <div class="form-field">
            <label for="flight-class">Flight class</label>
            <select id="flight-class" name="flightClass">
              <option value="economy">Economy</option>
              <option value="business">Business</option>
              <option value="first">First class</option>
            </select>
          </div>

          <div class="form-field">
            <label for="weather">Preferred weather</label>
            <select id="weather" name="weather">
              <option value="any">Any weather</option>
              <option value="warm">Warm</option>
              <option value="cold">Cold</option>
              <option value="moderate">Moderate</option>
            </select>
          </div>

          <div class="form-field">
            <label for="pace">Travel pace</label>
            <select id="pace" name="pace">
              <option value="relaxed">Relaxed</option>
              <option value="balanced">Balanced</option>
              <option value="packed">Packed schedule</option>
            </select>
          </div>
        </div>

        <div class="form-field">
          <label for="notes">Additional notes (optional)</label>
          <textarea
            id="notes"
            name="notes"
            rows="4"
            placeholder="e.g. dietary needs, accessibility, or walking preferences"
          ></textarea>
        </div>
      </section>

      <p id="form-status" class="form-status" role="status"></p>

      <button type="submit" class="primary-button">
        Create my journey →
      </button>
    </form>
  `;
}
