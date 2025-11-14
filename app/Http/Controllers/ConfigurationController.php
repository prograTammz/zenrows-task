<?php

namespace App\Http\Controllers;

use App\Models\Configuration;
use Illuminate\Http\Request;

class ConfigurationController extends Controller
{
    public function index(Request $request)
    {
        $guestId = $request->attributes->get('guest_session_id');

        $configs = Configuration::with(['origin', 'destination'])
            ->where('guest_session_id', $guestId)
            ->get();

        return response()->json([
            'guest_session_id' => $guestId,
            'configurations'   => $configs,
        ]);
    }

    public function store(Request $request)
    {
        $guestId = $request->attributes->get('guest_session_id');

        $data = $request->validate([
            'origin_id'      => 'required|uuid|exists:origins,id',
            'destination_id' => 'required|uuid|exists:destinations,id'
        ]);

        $config = Configuration::Create(
            [
                'guest_session_id' => $guestId,
                'origin_id'        => $data['origin_id'],
                'destination_id'   => $data['destination_id'],
            ]
        );

        return $config->load(['origin', 'destination']);
    }

    public function update(Request $request, Configuration $configuration)
    {

        return $configuration->load(['origin', 'destination']);
    }

    public function destroy(Request $request, Configuration $configuration)
    {
        // safety: only delete if belongs to this guest
        $guestId = $request->attributes->get('guest_session_id');

        if ($configuration->guest_session_id !== $guestId) {
            abort(403);
        }

        $configuration->delete();

        return response()->noContent();
    }
}