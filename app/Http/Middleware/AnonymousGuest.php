<?php

namespace App\Http\Middleware;

use App\Models\GuestSession;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class AnonymousGuest
{
    public function handle(Request $request, Closure $next): Response
    {
        // Try from session first
        $guestId = $request->session()->get('guest_session_id');

        // Or from cookie if you want
        if (! $guestId && $request->hasCookie('guest_session_id')) {
            $guestId = $request->cookie('guest_session_id');
            $request->session()->put('guest_session_id', $guestId);
        }

        if (! $guestId) {
            $guest = GuestSession::create();
            $guestId = $guest->id;

            $request->session()->put('guest_session_id', $guestId);
            // cookie for ~1 year
            cookie()->queue('guest_session_id', $guestId, 60 * 24 * 365);
        }

        // Make it easy for controllers
        $request->attributes->set('guest_session_id', $guestId);

        return $next($request);
    }
}
